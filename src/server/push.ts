/**
 * Peringatan masuk waktu solat melalui Web Push.
 *
 * - Push dihantar TANPA isi (tiada data peribadi, tiada penyulitan isi diperlukan). Service worker
 *   (public/sw.js) ambil /api/waktu-solat sendiri untuk tahu waktu mana yang baru masuk.
 * - Kunci VAPID dijana sendiri kali pertama dan disimpan dalam jadual settings, jadi tiada rahsia
 *   perlu ditetapkan.
 * - Sesuatu perlu memanggil /api/push/hantar setiap minit (contoh cron-job.org). Panggilan itu
 *   selamat diulang: setiap waktu solat hanya dihantar sekali.
 */
import { and, asc, eq, gt, inArray, like, lt } from 'drizzle-orm';
import { getDb } from '../../db';
import { pushSubscriptions, settings } from '../../db/schema';
import { CENTRE_EMAIL } from '../data';
import { PRAYERS, atMyTime, myDateKey } from '../solat';
import { getWaktuSolat } from './waktuSolat';

/** Hos perkhidmatan push pelayar yang dibenarkan (supaya pelayan tidak menghantar ke alamat sebarangan). */
const PUSH_HOSTS = [
  /^fcm\.googleapis\.com$/,
  /^updates\.push\.services\.mozilla\.com$/,
  /^web\.push\.apple\.com$/,
  /\.push\.apple\.com$/,
  /\.notify\.windows\.com$/,
];

export function isValidEndpoint(value: unknown): value is string {
  if (typeof value !== 'string' || value.length > 1000) return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && PUSH_HOSTS.some((re) => re.test(url.hostname));
  } catch {
    return false;
  }
}

const b64url = (bytes: ArrayBuffer | Uint8Array) =>
  btoa(String.fromCharCode(...new Uint8Array(bytes)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

type Vapid = { publicKey: string; privateJwk: JsonWebKey };

type Db = NonNullable<ReturnType<typeof getDb>>;

/** Kunci VAPID tapak ini. Dijana dan disimpan sekali sahaja. */
async function getVapid(db: Db): Promise<Vapid> {
  const [row] = await db.select().from(settings).where(eq(settings.key, 'vapid'));
  if (row) return JSON.parse(row.value) as Vapid;

  const pair = (await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, [
    'sign',
    'verify',
  ])) as CryptoKeyPair;
  const vapid: Vapid = {
    publicKey: b64url((await crypto.subtle.exportKey('raw', pair.publicKey)) as ArrayBuffer),
    privateJwk: (await crypto.subtle.exportKey('jwk', pair.privateKey)) as JsonWebKey,
  };
  // Jika dua permintaan jana serentak, yang pertama menang; baca semula supaya semua guna kunci sama.
  await db.insert(settings).values({ key: 'vapid', value: JSON.stringify(vapid) }).onConflictDoNothing();
  const [saved] = await db.select().from(settings).where(eq(settings.key, 'vapid'));
  return JSON.parse(saved.value) as Vapid;
}

export async function getPublicKey(): Promise<string | null> {
  const db = getDb();
  return db ? (await getVapid(db)).publicKey : null;
}

export async function saveSubscription(endpoint: string) {
  const db = getDb();
  if (!db) throw new Error('Pangkalan data tiada');
  await db
    .insert(pushSubscriptions)
    .values({ endpoint, createdAt: new Date().toISOString() })
    .onConflictDoNothing();
}

export async function removeSubscription(endpoint: string) {
  const db = getDb();
  if (!db) return;
  await db.delete(pushSubscriptions).where(eq(pushSubscriptions.endpoint, endpoint));
}

export async function countSubscriptions() {
  const db = getDb();
  if (!db) return 0;
  return (await db.select({ id: pushSubscriptions.id }).from(pushSubscriptions)).length;
}

/** Token VAPID (JWT ES256) untuk satu perkhidmatan push. */
async function vapidAuth(vapid: Vapid, endpoint: string) {
  const enc = (obj: unknown) => b64url(new TextEncoder().encode(JSON.stringify(obj)));
  const unsigned = `${enc({ typ: 'JWT', alg: 'ES256' })}.${enc({
    aud: new URL(endpoint).origin,
    exp: Math.floor(Date.now() / 1000) + 12 * 3600,
    sub: `mailto:${CENTRE_EMAIL}`,
  })}`;
  const key = await crypto.subtle.importKey('jwk', vapid.privateJwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, [
    'sign',
  ]);
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, new TextEncoder().encode(unsigned));
  return `vapid t=${unsigned}.${b64url(sig)}, k=${vapid.publicKey}`;
}

type PushOutcome = 'ok' | 'mati' | 'cuba-lagi' | 'gagal';

/**
 * Hantar satu push tanpa isi.
 * mati = langganan sudah tiada (buang); cuba-lagi = ralat sementara (rangkaian, 429, 5xx); gagal = ralat lain.
 */
async function sendEmptyPush(vapid: Vapid, endpoint: string): Promise<PushOutcome> {
  let res: Response;
  try {
    res = await fetch(endpoint, {
      method: 'POST',
      headers: { Authorization: await vapidAuth(vapid, endpoint), TTL: '900', Urgency: 'high', 'Content-Length': '0' },
    });
  } catch {
    return 'cuba-lagi';
  }
  if (res.ok) return 'ok';
  if (res.status === 404 || res.status === 410) return 'mati';
  console.warn('Push gagal', res.status, new URL(endpoint).hostname);
  return res.status === 429 || res.status >= 500 ? 'cuba-lagi' : 'gagal';
}

/** Peringatan dihantar jika waktu masuk dalam tempoh ini (supaya push lewat tidak dihantar berjam kemudian). */
const SEND_WINDOW_MS = 20 * 60 * 1000;
/** Had permintaan keluar bagi setiap panggilan (had Cloudflare Workers percuma = 50). */
const BATCH = 40;

export type SendResult = { prayer: string | null; sent: number; removed: number; remaining: boolean };

/**
 * Semak sama ada waktu solat baru masuk, dan hantar peringatan kepada semua pelanggan.
 * Selamat dipanggil berulang kali: kemajuan disimpan dalam settings ("push:YYYY-MM-DD:asar" = id terakhir dihantar).
 */
export async function sendDuePrayer(now = new Date()): Promise<SendResult> {
  const db = getDb();
  const none: SendResult = { prayer: null, sent: 0, removed: 0, remaining: false };
  if (!db) return none;

  const data = await getWaktuSolat();
  const todayKey = myDateKey(now);
  const today = data.days.find((d) => d.date === todayKey);
  if (!today) return none;

  // Waktu terkini yang sudah masuk (Syuruk bukan waktu solat).
  const due = PRAYERS.filter((p) => p.key !== 'syuruk')
    .map((p) => ({ ...p, at: atMyTime(today.date, today[p.key]) }))
    .filter((p) => p.at <= now && now.getTime() - p.at.getTime() <= SEND_WINDOW_MS)
    .pop();
  if (!due) return none;

  // Buang rekod hari-hari lepas.
  await db.delete(settings).where(and(like(settings.key, 'push:%'), lt(settings.key, `push:${todayKey}`)));

  const progressKey = `push:${todayKey}:${due.key}`;
  const retryKey = `push:${todayKey}:${due.key}:ulang`;
  const [progress] = await db.select().from(settings).where(eq(settings.key, progressKey));

  let batch: { id: number; endpoint: string }[];
  let remaining = false;
  if (progress?.value === 'done') {
    // Semua sudah dihantar sekali; cuba semula yang gagal sementara (selagi dalam tempoh 20 minit).
    const [claimed] = await db.delete(settings).where(eq(settings.key, retryKey)).returning();
    const ids = claimed ? (JSON.parse(claimed.value) as number[]).slice(0, 500) : [];
    if (ids.length === 0) return { ...none, prayer: due.key };
    const retryIds = ids.slice(0, BATCH);
    if (ids.length > BATCH) await saveRetry(db, retryKey, ids.slice(BATCH));
    batch = await db.select().from(pushSubscriptions).where(inArray(pushSubscriptions.id, retryIds));
    remaining = ids.length > BATCH;
  } else {
    const lastId = progress ? Number(progress.value) || 0 : 0;
    const subs = await db
      .select()
      .from(pushSubscriptions)
      .where(gt(pushSubscriptions.id, lastId))
      .orderBy(asc(pushSubscriptions.id))
      .limit(BATCH + 1);
    batch = subs.slice(0, BATCH);
    remaining = subs.length > BATCH;

    // Tuntut kumpulan ini dahulu, supaya panggilan serentak tidak menghantar dua kali.
    const nextValue = remaining ? String(batch[batch.length - 1].id) : 'done';
    if (progress) {
      const updated = await db
        .update(settings)
        .set({ value: nextValue })
        .where(and(eq(settings.key, progressKey), eq(settings.value, progress.value)))
        .returning();
      if (updated.length === 0) return { ...none, prayer: due.key, remaining: true };
    } else {
      const inserted = await db.insert(settings).values({ key: progressKey, value: nextValue }).onConflictDoNothing().returning();
      if (inserted.length === 0) return { ...none, prayer: due.key, remaining: true };
    }
  }

  const vapid = await getVapid(db);
  const results = await Promise.all(
    batch.map((s) => sendEmptyPush(vapid, s.endpoint).then((outcome) => ({ id: s.id, outcome }))),
  );
  const dead = results.filter((r) => r.outcome === 'mati').map((r) => r.id);
  if (dead.length > 0) await db.delete(pushSubscriptions).where(inArray(pushSubscriptions.id, dead));
  const retry = results.filter((r) => r.outcome === 'cuba-lagi').map((r) => r.id);
  if (retry.length > 0) await saveRetry(db, retryKey, retry);

  return {
    prayer: due.key,
    sent: results.filter((r) => r.outcome === 'ok').length,
    removed: dead.length,
    remaining: remaining || retry.length > 0,
  };
}

/** Tambah id ke senarai cuba semula. */
async function saveRetry(db: Db, key: string, ids: number[]) {
  const [row] = await db.select().from(settings).where(eq(settings.key, key));
  const merged = [...new Set([...(row ? (JSON.parse(row.value) as number[]) : []), ...ids])];
  await db
    .insert(settings)
    .values({ key, value: JSON.stringify(merged) })
    .onConflictDoUpdate({ target: settings.key, set: { value: JSON.stringify(merged) } });
}
