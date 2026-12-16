import { eq } from 'drizzle-orm';
import { getDb } from '../../../db';
import { members } from '../../../db/schema';
import { cleanRefCode, makeRefCode, normalizePhone, shortName } from '../../../src/kariah';

export const dynamic = 'force-dynamic';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
const fail = (message: string, status = 400) => json({ error: message }, status);

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Borang awam "Daftar Ahli Kariah". */
export async function POST(request: Request) {
  const db = getDb();
  if (!db) return fail('Pendaftaran belum dibuka. Sila cuba lagi nanti.', 503);

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return fail('Permintaan tidak sah.');
  }

  // Medan tersembunyi: manusia tidak nampak, bot biasanya isi.
  if (String(body.website ?? '').trim()) return json({ ok: true });

  const name = String(body.name ?? '').trim().replace(/\s+/g, ' ').slice(0, 100);
  const address = String(body.address ?? '').trim().slice(0, 300);
  const phone = normalizePhone(String(body.phone ?? ''));
  const email = String(body.email ?? '').trim().toLowerCase().slice(0, 120) || null;

  if (name.length < 2) return fail('Sila isi nama penuh.');
  if (address.length < 5) return fail('Sila isi alamat rumah.');
  if (!phone) return fail('Nombor telefon tidak sah. Contoh: 012-345 6789');
  if (email && !EMAIL.test(email)) return fail('Alamat e-mel tidak sah.');
  if (body.consent !== true) return fail('Sila tanda persetujuan untuk kami simpan maklumat anda.');

  // Sudah berdaftar: pulangkan pautan kongsi sedia ada (beri kod jika ahli lama belum ada).
  const alreadyRegistered = async () => {
    const [m] = await db
      .select({ id: members.id, name: members.name, refCode: members.refCode })
      .from(members)
      .where(eq(members.phone, phone));
    if (!m) return null;
    let refCode = m.refCode;
    if (!refCode) {
      refCode = makeRefCode();
      await db.update(members).set({ refCode }).where(eq(members.id, m.id));
    }
    return json({ ok: true, already: true, refCode, name: shortName(m.name) });
  };

  const existing = await alreadyRegistered();
  if (existing) return existing;

  // Siapa yang kongsi pautan kepada orang ini (game Juara Kongsi).
  let referredBy: number | null = null;
  const ref = cleanRefCode(body.ref);
  if (ref) {
    const [r] = await db.select({ id: members.id }).from(members).where(eq(members.refCode, ref));
    referredBy = r?.id ?? null;
  }

  const now = new Date().toISOString();
  for (let attempt = 0; attempt < 3; attempt++) {
    const refCode = makeRefCode();
    try {
      await db.insert(members).values({ name, address, phone, email, consentAt: now, createdAt: now, refCode, referredBy });
      return json({ ok: true, refCode, name: shortName(name) });
    } catch (error) {
      const msg = String((error as Error)?.message ?? error);
      if (!msg.includes('UNIQUE')) throw error;
      // Dua pendaftaran serentak dengan nombor yang sama.
      if (msg.includes('phone')) return (await alreadyRegistered()) ?? json({ ok: true, already: true });
      // Kod kongsi bertembung (jarang): cuba kod lain.
    }
  }
  return fail('Gagal daftar. Cuba lagi.', 500);
}
