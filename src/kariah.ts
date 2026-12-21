// Jenis dan fungsi kongsi untuk ahli kariah & pengumuman (dipakai di pelayan dan pelayar).

export interface Member {
  id: number;
  name: string;
  address: string;
  /** Format 60xxxxxxxxx. */
  phone: string;
  email: string | null;
  createdAt: string;
  /** Kod pautan kongsi peribadi. */
  refCode: string | null;
  /** id ahli yang menjemput (melalui pautan kongsi). */
  referredBy: number | null;
  /** Pelawat baru yang buka pautan kongsi ahli ini. */
  refVisits: number;
}

/** Satu orang dalam senarai rasmi ahli kariah surau (bukan daftar sendiri melalui borang). */
export interface SurauKariah {
  id: number;
  listNo: number | null;
  name: string;
  /** Format 60xxxxxxxxx, atau null jika nombor asal tidak sah. */
  phone: string | null;
  phoneAlt: string | null;
  /** Nombor seperti tertulis dalam senarai asal. */
  phoneRaw: string;
  note: string;
}

/** Satu baris Papan Juara Kongsi di laman utama: nama pendek sahaja (PDPA). */
export interface LeaderRow {
  name: string;
  joins: number;
  visits: number;
}

/** Markah peribadi untuk ahli yang ada kod kongsi. */
export interface MyShareStats {
  name: string;
  joins: number;
  visits: number;
  rank: number | null;
}

export interface Announcement {
  id: number;
  title: string;
  body: string;
  published: boolean;
  createdAt: string;
}

/** Tukar nombor telefon Malaysia ke format 60xxxxxxxxx. Pulang null jika tidak sah. */
export function normalizePhone(raw: string): string | null {
  let d = raw.replace(/\D/g, '');
  if (d.startsWith('0')) d = `6${d}`;
  else if (d.startsWith('1')) d = `60${d}`;
  return /^60\d{8,10}$/.test(d) ? d : null;
}

/** 60123456789 → 012-345 6789 */
export function formatPhone(phone: string): string {
  const local = phone.startsWith('60') ? `0${phone.slice(2)}` : phone;
  const head = local.slice(0, 3);
  const rest = local.slice(3);
  return `${head}-${rest.slice(0, rest.length - 4)} ${rest.slice(-4)}`;
}

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('ms-MY', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kuala_Lumpur' });

// ---------------------------------------------------------------- Game "Juara Kongsi"

/** Huruf mudah dibaca (tiada 0/O, 1/I/L). */
const REF_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

export function makeRefCode(length = 6): string {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => REF_ALPHABET[b % REF_ALPHABET.length]).join('');
}

/** Kod kongsi yang sah: huruf/nombor sahaja. Pulang null jika tidak sah. */
export function cleanRefCode(raw: unknown): string | null {
  const c = String(raw ?? '').trim().toUpperCase();
  return /^[A-Z0-9]{4,12}$/.test(c) ? c : null;
}

/** "Ahmad Rizal bin Ali" → "Ahmad R." : untuk paparan awam. */
export function shortName(full: string): string {
  const parts = full.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return 'Ahli kariah';
  const first = parts[0].charAt(0).toUpperCase() + parts[0].slice(1).toLowerCase();
  const next = parts.slice(1).find((p) => !/^(bin|binti|bt|b|a\/l|a\/p)$/i.test(p));
  return next ? `${first} ${next.charAt(0).toUpperCase()}.` : first;
}

/** Awal bulan semasa (waktu Malaysia) dalam ISO UTC, untuk banding dengan createdAt. */
export function monthStartIso(now = new Date()): string {
  const myt = new Date(now.getTime() + 8 * 3600_000);
  return new Date(Date.UTC(myt.getUTCFullYear(), myt.getUTCMonth(), 1) - 8 * 3600_000).toISOString();
}

export const shareUrl = (origin: string, code: string) => `${origin}/infak?ref=${code}`;

export const shareMessage = (url: string) =>
  'Assalamualaikum. Saya dah daftar sebagai ahli kariah Surau Ar-Rawdhah.\n\n' +
  'Kelas Al-Quran DELTA AQ SAR di surau kita perlukan RM10,000 sebulan untuk gaji guru dan bil surau. ' +
  'Jom sama-sama infak bulanan, dan daftar ahli kariah (percuma) di sini:\n' +
  url;

/** Kunci localStorage. */
export const LS_REF = 'dq_ref';
export const LS_MY_CODE = 'dq_my_code';
