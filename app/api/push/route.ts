import { parseTahajud } from '../../../src/amalan';
import { getPublicKey, isValidEndpoint, removeSubscription, saveSubscription } from '../../../src/server/push';

export const dynamic = 'force-dynamic';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

async function readBody(request: Request) {
  try {
    const body = (await request.json()) as { endpoint?: unknown; tahajud?: unknown };
    return { endpoint: isValidEndpoint(body.endpoint) ? body.endpoint : null, tahajud: parseTahajud(body.tahajud) };
  } catch {
    return { endpoint: null, tahajud: null };
  }
}

/** Kunci awam VAPID untuk pelayar melanggan peringatan waktu solat. */
export async function GET() {
  try {
    const publicKey = await getPublicKey();
    return publicKey ? json({ publicKey }) : json({ error: 'Peringatan belum tersedia.' }, 503);
  } catch (error) {
    console.error('Gagal baca kunci push', error);
    return json({ error: 'Peringatan belum tersedia.' }, 503);
  }
}

/** Simpan langganan peringatan (hanya alamat push pelayar dan pilihan tahajud; tiada data peribadi). */
export async function POST(request: Request) {
  const { endpoint, tahajud } = await readBody(request);
  if (!endpoint) return json({ error: 'Alamat push tidak sah.' }, 400);
  try {
    await saveSubscription(endpoint, tahajud);
    return json({ ok: true });
  } catch (error) {
    console.error('Gagal simpan langganan push', error);
    return json({ error: 'Tidak dapat simpan. Cuba lagi.' }, 500);
  }
}

/** Matikan peringatan. */
export async function DELETE(request: Request) {
  const { endpoint } = await readBody(request);
  if (endpoint) await removeSubscription(endpoint).catch((error) => console.error('Gagal buang langganan', error));
  return json({ ok: true });
}
