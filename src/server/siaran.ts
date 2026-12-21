import { desc, eq } from 'drizzle-orm';
import { env } from 'cloudflare:workers';
import { getDb } from '../../db';
import { broadcasts } from '../../db/schema';
import { cleanFbUrl, isFbShortLink, isFbVideoUrl } from '../siaran';
import type { Broadcast } from '../siaran';

export interface SiaranData {
  /** Siaran terbaru dahulu. Halaman awam guna yang pertama sahaja. */
  items: Broadcast[];
  /** true bila data datang dari pangkalan data (boleh diurus di /admin). */
  fromDb: boolean;
  /** true bila rahsia FB_PAGE_TOKEN ada, jadi siaran diambil automatik dari Facebook. */
  autoFb: boolean;
  /** true bila pangkalan data gagal dibaca (bukan sekadar tiada siaran). */
  failed?: boolean;
}

const toItem = (r: typeof broadcasts.$inferSelect): Broadcast => ({
  id: r.id,
  url: r.url,
  title: r.title,
  live: r.live === 1,
  vertical: r.vertical === 1,
  startedAt: r.startedAt,
  endedAt: r.endedAt,
  auto: Boolean(r.fbId),
});

export async function loadSiaran(limit = 20): Promise<SiaranData> {
  const autoFb = Boolean(env.FB_PAGE_TOKEN);
  const db = getDb();
  if (!db) return { items: [], fromDb: false, autoFb };
  try {
    await syncFromFacebook();
    await fixShortLinks(db);
    const rows = await db
      .select()
      .from(broadcasts)
      .where(eq(broadcasts.hidden, 0))
      .orderBy(desc(broadcasts.startedAt), desc(broadcasts.id))
      .limit(limit);
    return { items: rows.map(toItem), fromDb: true, autoFb };
  } catch (error) {
    console.error('Gagal baca siaran', error);
    return { items: [], fromDb: false, autoFb, failed: true };
  }
}

// ------------------------------------------------------------------ Ambil automatik dari Facebook

/**
 * Pilihan: jika rahsia FB_PAGE_TOKEN (Page access token halaman surau, dari admin Facebook Page) ditetapkan,
 * siaran live terbaru diambil terus dari Graph API, jadi admin tidak perlu tampal pautan.
 * Disemak paling kerap sekali setiap 2 minit bagi setiap pekerja.
 */
const GRAPH = 'https://graph.facebook.com/v26.0';
const SYNC_MS = 2 * 60 * 1000;
let lastSync = 0;

interface FbLiveVideo {
  id: string;
  status?: string;
  title?: string;
  creation_time?: string;
  permalink_url?: string;
  video?: { id?: string; permalink_url?: string };
}

export async function syncFromFacebook(force = false) {
  const token = env.FB_PAGE_TOKEN;
  const db = getDb();
  if (!token || !db) return;
  if (!force && Date.now() - lastSync < SYNC_MS) return;
  lastSync = Date.now();

  try {
    const page = env.FB_PAGE_ID || 'SurauArRawdhah';
    const fields = 'id,status,title,creation_time,permalink_url,video{id,permalink_url}';
    const res = await fetch(`${GRAPH}/${encodeURIComponent(page)}/live_videos?fields=${fields}&limit=3`, {
      headers: { authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) {
      console.error('Graph API live_videos gagal', res.status, await res.text().catch(() => ''));
      return;
    }
    const body = (await res.json()) as { data?: FbLiveVideo[] };
    for (const v of (body.data ?? []).slice().reverse()) {
      const status = (v.status ?? '').toUpperCase();
      // Hanya siaran yang sedang live atau rakamannya sudah diterbitkan.
      if (status !== 'LIVE' && status !== 'VOD') continue;
      const fbId = v.video?.id || v.id;
      const link = v.video?.permalink_url || v.permalink_url;
      if (!link) continue;
      const url = link.startsWith('http') ? link : `https://www.facebook.com${link}`;
      const live = status === 'LIVE' ? 1 : 0;
      const [existing] = await db.select().from(broadcasts).where(eq(broadcasts.fbId, fbId)).limit(1);
      if (!existing) {
        const now = new Date().toISOString();
        await db.insert(broadcasts).values({
          url,
          title: (v.title ?? '').slice(0, 160),
          live,
          startedAt: v.creation_time ? new Date(v.creation_time).toISOString() : now,
          endedAt: live ? null : now,
          fbId,
          createdAt: now,
        });
      } else if (existing.hidden !== 1 && existing.live === 1 && !live) {
        await db.update(broadcasts).set({ live: 0, endedAt: new Date().toISOString(), url }).where(eq(broadcasts.id, existing.id));
      }
    }
  } catch (error) {
    console.error('Gagal ambil siaran dari Facebook', error);
  }
}

// ------------------------------------------------------------------ Pautan kongsi pendek

/** Ejen pengguna perangkak pratonton Facebook: Facebook pulangkan pautan penuh tanpa perlu log masuk. */
const FB_UA = 'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)';

const metaUrl = (html: string) => {
  const m =
    html.match(/<meta[^>]+property=["']og:url["'][^>]+content=["']([^"']+)["']/i) ||
    html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:url["']/i) ||
    html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i);
  return m ? m[1].replace(/&amp;/g, '&') : null;
};

/**
 * Tukar pautan kongsi pendek (facebook.com/share/v/..., fb.watch/...) kepada pautan video penuh
 * (…/videos/ID), kerana pemain video Facebook tunjuk "Video unavailable" untuk pautan kongsi.
 * Jika gagal, pulangkan pautan asal.
 */
export async function expandFbLink(url: string, timeoutMs = 4000): Promise<string> {
  if (!isFbShortLink(url)) return url;
  let current = url;
  // Had masa keseluruhan (termasuk baca isi halaman), supaya Facebook yang lambat tidak melambatkan /surau.
  const signal = AbortSignal.timeout(timeoutMs);
  try {
    for (let hop = 0; hop < 5; hop++) {
      const res = await fetch(current, { redirect: 'manual', signal, headers: { 'user-agent': FB_UA, 'accept-language': 'en' } });
      const location = res.headers.get('location');
      if (location) {
        const target = new URL(location, current);
        // Halaman log masuk: pautan video ada dalam parameter ?next=
        const inner = target.searchParams.get('next');
        const innerClean = inner && cleanFbUrl(inner);
        if (innerClean && isFbVideoUrl(innerClean)) return innerClean;
        const next = cleanFbUrl(target.toString());
        if (!next) break;
        if (isFbVideoUrl(next)) return next;
        current = next;
        continue;
      }
      if (res.ok) {
        const found = metaUrl(await res.text());
        const cleaned = found && cleanFbUrl(found);
        if (cleaned && isFbVideoUrl(cleaned)) return cleaned;
      }
      break;
    }
  } catch (error) {
    console.error('Gagal tukar pautan kongsi Facebook', error);
  }
  return url;
}

/** Siaran terbaru yang masih guna pautan kongsi pendek: cuba tukar sekali lagi (paling kerap setiap 5 minit, had 2.5 saat). */
let lastFix = 0;
async function fixShortLinks(db: NonNullable<ReturnType<typeof getDb>>) {
  if (Date.now() - lastFix < 5 * 60 * 1000) return;
  lastFix = Date.now();
  const rows = await db
    .select()
    .from(broadcasts)
    .where(eq(broadcasts.hidden, 0))
    .orderBy(desc(broadcasts.startedAt))
    .limit(1);
  for (const r of rows) {
    if (!isFbShortLink(r.url)) continue;
    const full = await expandFbLink(r.url, 2500);
    if (full !== r.url) await db.update(broadcasts).set({ url: full }).where(eq(broadcasts.id, r.id));
  }
}
