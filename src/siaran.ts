import { myDateKey } from './solat';

/** Halaman Facebook Surau Ar-Rawdhah, tempat siaran kuliah dibuat. */
export const SURAU_FB_URL = 'https://www.facebook.com/SurauArRawdhah';
export const SURAU_NAME = 'Surau Ar-Rawdhah';

/** Label "Sedang Live" hilang sendiri selepas tempoh ini jika admin terlupa tekan "Tamat live". */
export const LIVE_MAX_MS = 3 * 3600 * 1000;

/** Satu siaran kuliah (video Facebook). */
export interface Broadcast {
  id: number;
  url: string;
  title: string;
  live: boolean;
  vertical: boolean;
  startedAt: string;
  endedAt: string | null;
  /** Diambil automatik dari Facebook (Graph API), bukan ditampal admin. */
  auto: boolean;
}

/**
 * live  = sedang live sekarang
 * today = rakaman kuliah hari ini (siaran sudah tamat)
 * last  = siaran hari ini belum bermula, papar rakaman terakhir
 * none  = belum ada siaran langsung
 */
export type SiaranStatus = 'live' | 'today' | 'last' | 'none';

export function siaranStatus(b: Broadcast | null, now: Date): SiaranStatus {
  if (!b) return 'none';
  const started = new Date(b.startedAt);
  if (b.live && !b.endedAt && now.getTime() - started.getTime() < LIVE_MAX_MS) return 'live';
  return myDateKey(started) === myDateKey(now) ? 'today' : 'last';
}

/**
 * Pautan pemain video Facebook untuk iframe. Lebar dan tinggi mesti sama dengan saiz iframe:
 * tanpa itu Facebook lukis pemain 500px lebar, jadi di telefon video terpotong atau tidak kelihatan.
 */
export const fbEmbedUrl = (url: string, width?: number, height?: number) =>
  `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false&autoplay=false&allowfullscreen=true` +
  (width && height ? `&width=${Math.round(width)}&height=${Math.round(height)}` : '');

/** Plugin halaman Facebook: hantaran terkini surau (termasuk live) dipaparkan sendiri oleh Facebook. */
export const fbPagePluginUrl = (width: number) =>
  `https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(SURAU_FB_URL)}&tabs=timeline&width=${width}&height=640&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false`;

const FB_HOSTS = /(^|\.)(facebook\.com|fb\.com|fb\.watch)$/i;

/** Parameter yang perlu dikekalkan (ID video / hantaran). Selebihnya (penjejak kongsi) dibuang. */
const KEEP_PARAMS = ['v', 'story_fbid', 'id', 'fbid'];

/**
 * Kemaskan pautan Facebook yang ditampal dari telefon: web./m.facebook.com jadi www.facebook.com,
 * buang penjejak (?mibextid=, &rdid= ...). Pulangkan null jika bukan pautan Facebook.
 */
export function cleanFbUrl(raw: string): string | null {
  let u: URL;
  try {
    const text = raw.trim();
    u = new URL(/^https?:\/\//i.test(text) ? text : `https://${text}`);
  } catch {
    return null;
  }
  if (!FB_HOSTS.test(u.hostname)) return null;
  if (/(^|\.)facebook\.com$|(^|\.)fb\.com$/i.test(u.hostname)) u.hostname = 'www.facebook.com';
  u.protocol = 'https:';
  u.hash = '';
  const kept = new URLSearchParams();
  for (const k of KEEP_PARAMS) {
    const v = u.searchParams.get(k);
    if (v) kept.set(k, v);
  }
  u.search = kept.toString();
  if (u.pathname === '/' && !u.search) return null;
  return u.toString();
}

/** Pautan kongsi pendek (fb.watch, facebook.com/share/...) yang pemain video Facebook tidak boleh buka terus. */
export const isFbShortLink = (url: string) => /^https:\/\/(fb\.watch\/|www\.facebook\.com\/share\/)/i.test(url);

/** Pautan video penuh yang boleh dibenam (…/videos/ID, watch?v=, reel, live). */
export const isFbVideoUrl = (url: string) => /\/videos\/|\/watch\/?\?v=|\/reel\/|\/live\//i.test(url);

/** Tarikh + masa ringkas waktu Malaysia, contoh "Isnin, 21 Disember 2026 · 6.45 pagi". */
export function formatSiaranDate(iso: string) {
  const d = new Date(iso);
  const tarikh = d.toLocaleDateString('ms-MY', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Kuala_Lumpur',
  });
  const [h, m] = d
    .toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kuala_Lumpur' })
    .split(':')
    .map(Number);
  const waktu = h < 12 ? 'pagi' : h < 14 ? 'tengah hari' : h < 19 ? 'petang' : 'malam';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${tarikh} · ${h12}.${String(m).padStart(2, '0')} ${waktu}`;
}
