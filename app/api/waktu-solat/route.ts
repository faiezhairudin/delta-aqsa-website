import { getWaktuSolat } from '../../../src/server/waktuSolat';

export const dynamic = 'force-dynamic';

/** Waktu solat zon SGR03 (Klang) untuk hari ini dan dua hari berikutnya. */
export async function GET() {
  return new Response(JSON.stringify(await getWaktuSolat()), {
    headers: { 'content-type': 'application/json', 'cache-control': 'public, max-age=1800' },
  });
}
