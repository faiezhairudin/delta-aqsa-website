import { eq } from 'drizzle-orm';
import { getDb } from '../../../db';
import { members } from '../../../db/schema';
import { normalizePhone } from '../../../src/kariah';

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

  const existing = await db.select({ id: members.id }).from(members).where(eq(members.phone, phone));
  if (existing.length) return json({ ok: true, already: true });

  const now = new Date().toISOString();
  try {
    await db.insert(members).values({ name, address, phone, email, consentAt: now, createdAt: now });
  } catch (error) {
    // Dua pendaftaran serentak dengan nombor yang sama.
    if (String((error as Error)?.message ?? error).includes('UNIQUE')) return json({ ok: true, already: true });
    throw error;
  }
  return json({ ok: true });
}
