import { cleanRefCode } from '../../../src/kariah';
import { loadLeaderboard, loadMyStats, recordVisit } from '../../../src/server/kariah';

export const dynamic = 'force-dynamic';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

/** Papan Juara Kongsi, dan markah sendiri jika ?code= diberi. */
export async function GET(request: Request) {
  const code = cleanRefCode(new URL(request.url).searchParams.get('code'));
  const [board, me] = await Promise.all([loadLeaderboard(), code ? loadMyStats(code) : Promise.resolve(null)]);
  return json({ board, me });
}

/** Pelawat baru buka pautan kongsi (pelayar hanya hantar sekali bagi setiap kod). */
export async function POST(request: Request) {
  let body: Record<string, unknown> = {};
  try {
    body = await request.json();
  } catch {
    /* abaikan */
  }
  const code = cleanRefCode(body.code);
  if (code) await recordVisit(code).catch((error) => console.error('Gagal rekod lawatan', error));
  return json({ ok: true });
}
