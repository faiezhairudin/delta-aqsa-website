import { getNotisSemasa } from '../../../../src/server/push';

export const dynamic = 'force-dynamic';

/** Dipanggil service worker bila push sampai: pulangkan tajuk, isi dan pautan notifikasi untuk masa ini. */
export async function POST(request: Request) {
  const headers = { 'content-type': 'application/json', 'cache-control': 'no-store' };
  try {
    const { endpoint } = (await request.json()) as { endpoint?: unknown };
    const notis = await getNotisSemasa(typeof endpoint === 'string' ? endpoint : '');
    return new Response(JSON.stringify({ notis }), { headers });
  } catch (error) {
    console.error('Gagal sediakan isi notifikasi', error);
    return new Response(JSON.stringify({ notis: null }), { status: 500, headers });
  }
}
