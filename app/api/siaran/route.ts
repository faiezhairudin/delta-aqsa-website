import { loadSiaran } from '../../../src/server/siaran';

export const dynamic = 'force-dynamic';

/** Siaran terbaru untuk halaman /surau (disemak semula setiap minit oleh pelayar). */
export async function GET() {
  const { items, failed } = await loadSiaran(1);
  // Ralat sementara: jangan pulangkan "tiada siaran", supaya video yang sedang ditonton tidak hilang.
  if (failed) return new Response(JSON.stringify({ error: 'Cuba lagi.' }), { status: 503, headers: { 'cache-control': 'no-store' } });
  return new Response(JSON.stringify({ item: items[0] ?? null, now: new Date().toISOString() }), {
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });
}
