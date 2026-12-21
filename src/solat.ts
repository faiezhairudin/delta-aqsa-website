// =====================================================================
// Waktu solat (zon JAKIM SGR03: Klang & Kuala Langat, ditetapkan oleh Faiz Dis 2026) dan kiraan hari
// ke tarikh-tarikh penting Islam. Dikongsi oleh pelayan (/api/waktu-solat) dan pelayar.
// =====================================================================

/** Zon JAKIM yang diikut surau (Seksyen 30 terletak dalam daerah Klang). */
export const SOLAT_ZONE = 'SGR03';
export const SOLAT_ZONE_LABEL = 'Klang & Kuala Langat (SGR03)';

/** Koordinat Surau Ar-Rawdhah, Seksyen 30 Shah Alam (untuk kiraan anggaran jika sumber JAKIM gagal). */
const LAT = 3.0;
const LNG = 101.53;
/** Malaysia sentiasa UTC+8 (tiada waktu musim panas). */
export const MY_OFFSET_MS = 8 * 3600 * 1000;

export const PRAYERS = [
  { key: 'subuh', label: 'Subuh' },
  { key: 'syuruk', label: 'Syuruk' },
  { key: 'zohor', label: 'Zohor' },
  { key: 'asar', label: 'Asar' },
  { key: 'maghrib', label: 'Maghrib' },
  { key: 'isyak', label: 'Isyak' },
] as const;
export type PrayerKey = (typeof PRAYERS)[number]['key'];

/** Waktu solat satu hari. Masa dalam format "HH:MM" (waktu Malaysia). */
export type SolatDay = { date: string; hijri?: string } & Record<PrayerKey, string>;

export type SolatResponse = {
  zone: string;
  /** jakim = e-solat.gov.my, waktusolat = api.waktusolat.app (salinan data JAKIM), anggaran = kiraan sendiri. */
  source: 'jakim' | 'waktusolat' | 'anggaran';
  days: SolatDay[];
};

/** Tarikh Malaysia hari ini (YYYY-MM-DD). */
export const myDateKey = (now: Date = new Date()) => new Date(now.getTime() + MY_OFFSET_MS).toISOString().slice(0, 10);

export const addDays = (dateKey: string, n: number) => {
  const d = new Date(`${dateKey}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

/** Masa "HH:MM" pada tarikh Malaysia -> Date sebenar. */
export const atMyTime = (dateKey: string, hhmm: string) =>
  new Date(Date.parse(`${dateKey}T${hhmm}:00Z`) - MY_OFFSET_MS);

const pad = (n: number) => String(n).padStart(2, '0');

/** "13:14" -> "1:14 ptg" */
export const formatSolatTime = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  const suffix = h < 12 ? 'pg' : h < 14 ? 'tgh' : h < 19 ? 'ptg' : 'mlm';
  return `${h % 12 === 0 ? 12 : h % 12}:${pad(m)} ${suffix}`;
};

// ---------- Kiraan anggaran (sandaran sahaja) ----------
// Kaedah JAKIM: Subuh 20°, Isyak 18°, Asar mazhab Syafie, ihtiyati 2 minit.

const rad = (d: number) => (d * Math.PI) / 180;
const deg = (r: number) => (r * 180) / Math.PI;

function sunPosition(jd: number) {
  const d = jd - 2451545.0;
  const g = rad((357.529 + 0.98560028 * d) % 360);
  const q = (280.459 + 0.98564736 * d) % 360;
  const L = rad((q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) % 360);
  const e = rad(23.439 - 0.00000036 * d);
  const RA = deg(Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L))) / 15;
  const decl = Math.asin(Math.sin(e) * Math.sin(L));
  let eqt = q / 15 - ((RA + 24) % 24);
  eqt = ((eqt + 12) % 24 + 24) % 24 - 12;
  return { decl, eqt };
}

/** Kira waktu solat anggaran untuk satu tarikh Malaysia. */
export function computeSolatDay(dateKey: string): SolatDay {
  const [y, m, d] = dateKey.split('-').map(Number);
  const jd = Date.UTC(y, m - 1, d, 4) / 86400000 + 2440587.5; // tengah hari waktu tempatan
  const { decl, eqt } = sunPosition(jd);
  const noon = 12 + 8 - LNG / 15 - eqt;
  const lat = rad(LAT);
  const hourAngle = (altitude: number) =>
    deg(Math.acos((Math.sin(rad(altitude)) - Math.sin(lat) * Math.sin(decl)) / (Math.cos(lat) * Math.cos(decl)))) / 15;
  const asrAlt = deg(Math.atan(1 / (1 + Math.tan(Math.abs(lat - decl)))));
  const fmt = (h: number, ihtiyatiMin: number) => {
    const total = Math.ceil(h * 60 + ihtiyatiMin);
    return `${pad(Math.floor(total / 60) % 24)}:${pad(total % 60)}`;
  };
  return {
    date: dateKey,
    subuh: fmt(noon - hourAngle(-20), 2),
    syuruk: fmt(noon - hourAngle(-0.833), -2),
    zohor: fmt(noon, 2),
    asar: fmt(noon + hourAngle(asrAlt), 2),
    maghrib: fmt(noon + hourAngle(-0.833), 2),
    isyak: fmt(noon + hourAngle(-18), 2),
  };
}

// ---------- Tarikh penting (kalendar Hijrah) ----------

/** Peristiwa ikut tarikh Hijrah. Tarikh Masihi dikira automatik setiap tahun. */
export const TARIKH_PENTING = [
  { name: 'Israk & Mikraj', month: 7, day: 27 },
  { name: 'Nisfu Syaaban', month: 8, day: 15 },
  { name: 'Awal Ramadan', month: 9, day: 1, ramadan: true },
  { name: 'Nuzul Al-Quran', month: 9, day: 17 },
  { name: 'Hari Raya Aidilfitri', month: 10, day: 1 },
  { name: 'Hari Arafah', month: 12, day: 9 },
  { name: 'Hari Raya Aidiladha', month: 12, day: 10 },
  { name: 'Awal Muharram', month: 1, day: 1 },
  { name: 'Maulidur Rasul', month: 3, day: 12 },
] as const;

/**
 * Tarikh rasmi Malaysia (YYYY-MM-DD) bila sudah diumumkan, untuk ganti tarikh anggaran.
 * Kunci: "tahunHijrah-bulan-hari", contoh '1448-9-1': '2027-02-08'.
 */
export const TARIKH_RASMI: Record<string, string> = {};

export const HIJRI_MONTHS = [
  'Muharram',
  'Safar',
  'Rabiulawal',
  'Rabiulakhir',
  'Jamadilawal',
  'Jamadilakhir',
  'Rejab',
  'Syaaban',
  'Ramadan',
  'Syawal',
  'Zulkaedah',
  'Zulhijjah',
];

export type Hijri = { year: number; month: number; day: number };

let hijriFormatter: Intl.DateTimeFormat | null | undefined;

/** Tarikh Hijrah (Umm al-Qura) untuk tarikh Masihi YYYY-MM-DD. null jika pelayar tak sokong. */
export function toHijri(dateKey: string): Hijri | null {
  if (hijriFormatter === undefined) {
    try {
      hijriFormatter = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', {
        day: 'numeric',
        month: 'numeric',
        year: 'numeric',
        timeZone: 'UTC',
      });
    } catch {
      hijriFormatter = null;
    }
  }
  if (!hijriFormatter) return null;
  const parts = Object.fromEntries(
    hijriFormatter.formatToParts(new Date(`${dateKey}T12:00:00Z`)).map((p) => [p.type, p.value]),
  );
  const h = { year: parseInt(parts.year, 10), month: parseInt(parts.month, 10), day: parseInt(parts.day, 10) };
  return Number.isFinite(h.year) && Number.isFinite(h.month) && Number.isFinite(h.day) ? h : null;
}

export const formatHijri = (h: Hijri) => `${h.day} ${HIJRI_MONTHS[h.month - 1]} ${h.year}H`;

/** "1448-06-30" (dari JAKIM) -> Hijri */
export function parseHijri(text: string | undefined): Hijri | null {
  const m = text?.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  return m ? { year: +m[1], month: +m[2], day: +m[3] } : null;
}

export type UpcomingEvent = { name: string; date: string; daysLeft: number; hijri: string; ramadan: boolean; official: boolean };

/**
 * Beza hari antara kalendar Umm al-Qura pelayar dengan tarikh Hijrah JAKIM hari ini.
 * Contoh: Umm al-Qura kata 12 Rejab, JAKIM kata 11 Rejab -> tarikh Malaysia 1 hari lewat (+1).
 */
export function hijriOffset(todayKey: string, jakim: Hijri | null): number {
  if (!jakim) return 0;
  // Cari s supaya Umm al-Qura (hari ini + s) = tarikh JAKIM hari ini; berfungsi merentas bulan/tahun.
  for (const shift of [0, -1, 1, -2, 2]) {
    const uq = toHijri(addDays(todayKey, shift));
    if (uq && uq.year === jakim.year && uq.month === jakim.month && uq.day === jakim.day) return -shift;
  }
  return 0;
}

/**
 * Senarai tarikh penting akan datang (dalam ~13 bulan), yang terdekat dahulu.
 * offsetDays: anjakan supaya ikut takwim JAKIM (lihat hijriOffset).
 */
export function upcomingEvents(todayKey: string, offsetDays = 0): UpcomingEvent[] {
  if (!toHijri(todayKey)) return [];
  const found: UpcomingEvent[] = [];
  const seen = new Set<string>();
  for (let i = -3; i <= 400; i++) {
    const dateKey = addDays(todayKey, i + offsetDays);
    const h = toHijri(addDays(todayKey, i));
    if (!h) continue;
    for (const ev of TARIKH_PENTING) {
      const key = `${h.year}-${ev.month}-${ev.day}`;
      if (h.month === ev.month && h.day === ev.day && !seen.has(key)) {
        seen.add(key);
        const official = TARIKH_RASMI[key];
        const date = official ?? dateKey;
        const daysLeft = Math.round((Date.parse(date) - Date.parse(todayKey)) / 86400000);
        if (daysLeft >= 0)
          found.push({
            name: ev.name,
            date,
            daysLeft,
            hijri: `${ev.day} ${HIJRI_MONTHS[ev.month - 1]} ${h.year}H`,
            ramadan: 'ramadan' in ev,
            official: Boolean(official),
          });
      }
    }
  }
  return found.sort((a, b) => a.daysLeft - b.daysLeft);
}

const MONTHS_MS = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'];
const DAYS_MS = ['Ahad', 'Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu'];

/** "2027-02-08" -> "Isnin, 8 Feb 2027" */
export const formatMasihi = (dateKey: string, withDay = true) => {
  const d = new Date(`${dateKey}T00:00:00Z`);
  const s = `${d.getUTCDate()} ${MONTHS_MS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  return withDay ? `${DAYS_MS[d.getUTCDay()]}, ${s}` : s;
};
