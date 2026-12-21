import { SOLAT_ZONE, addDays, computeSolatDay, myDateKey } from '../../../src/solat';
import type { SolatDay, SolatResponse } from '../../../src/solat';

export const dynamic = 'force-dynamic';

const DAYS_AHEAD = 3;
const MONTHS: Record<string, string> = {
  jan: '01', feb: '02', mar: '03', apr: '04', may: '05', jun: '06',
  jul: '07', aug: '08', sep: '09', oct: '10', nov: '11', dec: '12',
  mac: '03', mei: '05', ogo: '08', okt: '10', dis: '12',
};

/** Simpanan sementara dalam memori pekerja, supaya JAKIM tidak dipanggil setiap kali laman dibuka. */
let cache: { key: string; at: number; body: SolatResponse } | null = null;
const CACHE_MS = 6 * 3600 * 1000;

const hhmmFromText = (t: unknown) => {
  const m = typeof t === 'string' ? t.match(/^(\d{1,2}):(\d{2})/) : null;
  return m ? `${m[1].padStart(2, '0')}:${m[2]}` : null;
};
/** Masa unix (saat) -> "HH:MM" waktu Malaysia. */
const hhmmFromUnix = (t: unknown) =>
  typeof t === 'number' ? new Date(t * 1000 + 8 * 3600 * 1000).toISOString().slice(11, 16) : hhmmFromText(t);

function complete(day: Partial<SolatDay>): day is SolatDay {
  return ['subuh', 'syuruk', 'zohor', 'asar', 'maghrib', 'isyak'].every((k) => typeof day[k as keyof SolatDay] === 'string');
}

async function fetchJson(url: string) {
  const res = await fetch(url, {
    headers: { accept: 'application/json', 'user-agent': 'Mozilla/5.0 (laman Surau Ar-Rawdhah)' },
    signal: AbortSignal.timeout(6000),
  });
  if (!res.ok) throw new Error(`${url} -> ${res.status}`);
  return res.json() as Promise<Record<string, unknown>>;
}

/** Sumber rasmi JAKIM e-Solat (seminggu). */
async function fromJakim(): Promise<SolatDay[]> {
  const data = await fetchJson(
    `https://www.e-solat.gov.my/index.php?r=esolatApi/takwimsolat&period=week&zone=${SOLAT_ZONE}`,
  );
  const rows = Array.isArray(data.prayerTime) ? (data.prayerTime as Record<string, unknown>[]) : [];
  return rows
    .map((r) => {
      // e-Solat returns both "21-Dis-2026" and "21-Dec-2026".
      const m = String(r.date ?? '').match(/^(\d{1,2})-([A-Za-z]{3})-(\d{4})$/);
      const month = m && MONTHS[m[2].toLowerCase()];
      const date = m && month ? `${m[3]}-${month}-${m[1].padStart(2, '0')}` : '';
      return {
        date,
        hijri: typeof r.hijri === 'string' ? r.hijri : undefined,
        subuh: hhmmFromText(r.fajr),
        syuruk: hhmmFromText(r.syuruk),
        zohor: hhmmFromText(r.dhuhr),
        asar: hhmmFromText(r.asr),
        maghrib: hhmmFromText(r.maghrib),
        isyak: hhmmFromText(r.isha),
      } as Partial<SolatDay>;
    })
    .filter((d): d is SolatDay => Boolean(d.date) && complete(d));
}

/** api.waktusolat.app: salinan terbuka data JAKIM (sebulan). */
async function fromWaktuSolat(year: number, month: number): Promise<SolatDay[]> {
  const data = await fetchJson(`https://api.waktusolat.app/v2/solat/${SOLAT_ZONE}?year=${year}&month=${month}`);
  const rows = Array.isArray(data.prayers) ? (data.prayers as Record<string, unknown>[]) : [];
  return rows
    .map((r) => {
      const day = Number(r.day);
      return {
        date: `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
        hijri: typeof r.hijri === 'string' ? r.hijri : undefined,
        subuh: hhmmFromUnix(r.fajr),
        syuruk: hhmmFromUnix(r.syuruk),
        zohor: hhmmFromUnix(r.dhuhr),
        asar: hhmmFromUnix(r.asr),
        maghrib: hhmmFromUnix(r.maghrib),
        isyak: hhmmFromUnix(r.isha),
      } as Partial<SolatDay>;
    })
    .filter((d): d is SolatDay => Number.isFinite(Number(d.date?.slice(8))) && complete(d));
}

/** Ambil hari ini + beberapa hari akan datang daripada senarai. */
function pick(all: SolatDay[], today: string) {
  const wanted = Array.from({ length: DAYS_AHEAD }, (_, i) => addDays(today, i));
  const byDate = new Map(all.map((d) => [d.date, d]));
  return wanted.map((date) => byDate.get(date)).filter((d): d is SolatDay => Boolean(d));
}

async function load(today: string): Promise<SolatResponse> {
  try {
    const days = pick(await fromJakim(), today);
    if (days.length >= 2 && days[0].date === today) return { zone: SOLAT_ZONE, source: 'jakim', days };
  } catch (error) {
    console.warn('e-solat JAKIM gagal', error);
  }
  try {
    const [y, m] = today.split('-').map(Number);
    const nextMonth = m === 12 ? [y + 1, 1] : [y, m + 1];
    const [thisM, nextM] = await Promise.all([
      fromWaktuSolat(y, m),
      fromWaktuSolat(nextMonth[0], nextMonth[1]).catch(() => [] as SolatDay[]),
    ]);
    const days = pick([...thisM, ...nextM], today);
    if (days.length >= 2 && days[0].date === today) return { zone: SOLAT_ZONE, source: 'waktusolat', days };
  } catch (error) {
    console.warn('waktusolat.app gagal', error);
  }
  return {
    zone: SOLAT_ZONE,
    source: 'anggaran',
    days: Array.from({ length: DAYS_AHEAD }, (_, i) => computeSolatDay(addDays(today, i))),
  };
}

/** Waktu solat zon SGR01 untuk hari ini dan dua hari berikutnya. */
/** Cache Cloudflare (dikongsi semua pekerja di lokasi yang sama), supaya JAKIM tidak dipanggil bila pekerja baru bermula. */
const edgeCache = (): Cache | null => {
  try {
    return (globalThis.caches as unknown as { default?: Cache } | undefined)?.default ?? null;
  } catch {
    return null;
  }
};
const edgeKey = (today: string) => new Request(`https://cache.internal/waktu-solat/${SOLAT_ZONE}/${today}`);

async function readEdge(today: string): Promise<SolatResponse | null> {
  try {
    const hit = await edgeCache()?.match(edgeKey(today));
    return hit ? ((await hit.json()) as SolatResponse) : null;
  } catch {
    return null;
  }
}

async function writeEdge(today: string, body: SolatResponse) {
  try {
    await edgeCache()?.put(
      edgeKey(today),
      new Response(JSON.stringify(body), { headers: { 'content-type': 'application/json', 'cache-control': 'public, max-age=21600' } }),
    );
  } catch {
    // Cache tidak tersedia: abaikan.
  }
}

export async function GET() {
  const today = myDateKey();
  if (!cache || cache.key !== today || Date.now() - cache.at > CACHE_MS) {
    const fromEdge = await readEdge(today);
    if (fromEdge) {
      cache = { key: today, at: Date.now(), body: fromEdge };
      return json(fromEdge);
    }
    const body = await load(today);
    if (body.source !== 'anggaran') await writeEdge(today, body);
    // Kiraan anggaran tidak disimpan lama supaya sumber rasmi dicuba semula.
    cache = { key: today, at: body.source === 'anggaran' ? Date.now() - CACHE_MS + 10 * 60 * 1000 : Date.now(), body };
  }
  return json(cache.body);
}

const json = (body: SolatResponse) =>
  new Response(JSON.stringify(body), {
    headers: { 'content-type': 'application/json', 'cache-control': 'public, max-age=1800' },
  });
