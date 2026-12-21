import { sendDuePrayer } from '../../../../src/server/push';

export const dynamic = 'force-dynamic';

/**
 * Dipanggil setiap minit oleh penjadual luar (contoh cron-job.org). Hantar peringatan bila waktu solat
 * baru masuk. Selamat dipanggil sesiapa dan berulang kali: setiap waktu hanya dihantar sekali.
 */
async function run() {
  try {
    const result = await sendDuePrayer();
    return new Response(JSON.stringify(result), { headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
  } catch (error) {
    console.error('Gagal hantar peringatan solat', error);
    return new Response(JSON.stringify({ error: 'gagal' }), { status: 500, headers: { 'content-type': 'application/json' } });
  }
}

export const GET = run;
export const POST = run;
