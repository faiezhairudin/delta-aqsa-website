import { loadSiaran } from '../../../src/server/siaran';

export const dynamic = 'force-dynamic';

/** Siaran terbaru untuk halaman /surau (disemak semula setiap minit oleh pelayar). */
export async function GET() {
  const { items } = await loadSiaran(1);
  return new Response(JSON.stringify({ item: items[0] ?? null, now: new Date().toISOString() }), {
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });
}
