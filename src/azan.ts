/**
 * Pemain audio azan (satu untuk seluruh laman).
 *
 * Sumber audio (kedua-duanya CC BY 3.0, daripada Wikimedia Commons; kredit dipaparkan di kad amalan):
 * - azan.mp3: azan di Masjid Nabawi, rakaman ejaz215.
 * - azan-subuh.mp3: azan Subuh (ada "as-solatu khairum minan-naum") di Masjid Malmö, rakaman Besim Azemi.
 */
import type { WaktuAmalan } from './amalan';

const SRC = { biasa: '/audio/azan.mp3', subuh: '/audio/azan-subuh.mp3' };

export const KREDIT_AZAN = {
  biasa: {
    teks: 'Azan Masjid Nabawi, rakaman ejaz215 (CC BY 3.0)',
    url: 'https://commons.wikimedia.org/wiki/File:33937_ejaz215_call-to-prayer-from-the-prophet-s-mo.ogg',
  },
  subuh: {
    teks: 'Azan Subuh Masjid Malmö, rakaman Besim Azemi (CC BY 3.0, dipotong)',
    url: 'https://commons.wikimedia.org/wiki/File:Eid_al-Fitr_Fajr_azan_at_Malm%C3%B6_Mosque_-_19_August_2012.webm',
  },
};

export const jenisAzan = (waktu: WaktuAmalan) => (waktu === 'subuh' ? 'subuh' : 'biasa');

/** Klip senyap pendek: dimainkan dalam klik supaya iPhone benarkan pemain yang sama berbunyi selepas itu. */
const SENYAP =
  'data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMQAAAAAAAAAAAAAA/+MYxAAAAANIAAAAAExBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV/+MYxDsAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV/+MYxHYAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV/+MYxLEAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV';

export type StatusAzan = 'senyap' | 'memuat' | 'main';

let el: HTMLAudioElement | null = null;
let status: StatusAzan = 'senyap';
let giliran = 0;
const pendengar = new Set<() => void>();
const blobs = new Map<string, string>();

const setStatus = (s: StatusAzan) => {
  status = s;
  pendengar.forEach((f) => f());
};
export const statusAzan = () => status;
export const pantauAzan = (f: () => void) => {
  pendengar.add(f);
  return () => {
    pendengar.delete(f);
  };
};

function pemain() {
  if (!el) {
    el = new Audio();
    el.addEventListener('ended', () => {
      if (el?.src.startsWith('blob:')) setStatus('senyap');
    });
    // Dijeda dari luar (contoh panggilan telefon atau kawalan skrin kunci).
    el.addEventListener('pause', () => {
      if (el?.src.startsWith('blob:') && status === 'main') setStatus('senyap');
    });
  }
  return el;
}

/** Panggil dalam klik pengguna supaya azan boleh berbunyi sendiri kemudian, selagi laman terbuka. */
export function bukaKunciAzan() {
  if (status !== 'senyap') return;
  const a = pemain();
  a.src = SENYAP;
  void a.play().catch(() => undefined);
}

/** Mainkan azan penuh. Pulangkan false jika pelayar menyekat bunyi (pengguna perlu tekan butang). */
export async function mainAzan(waktu: WaktuAmalan): Promise<boolean> {
  const src = SRC[jenisAzan(waktu)];
  bukaKunciAzan();
  const ini = ++giliran;
  setStatus('memuat');
  try {
    // Dimuat penuh dahulu: Safari enggan main terus dari pelayan yang tidak menyokong permintaan separa (Range).
    let url = blobs.get(src);
    if (!url) {
      const res = await fetch(src);
      if (!res.ok) throw new Error(`${src} -> ${res.status}`);
      url = URL.createObjectURL(await res.blob());
      blobs.set(src, url);
    }
    if (ini !== giliran) return true; // Dihentikan semasa memuat.
    const a = pemain();
    a.src = url;
    await a.play();
    if (ini === giliran) setStatus('main');
    return true;
  } catch (error) {
    if (ini !== giliran) return true;
    console.warn('Azan tidak dapat dimainkan', error);
    setStatus('senyap');
    return false;
  }
}

export function hentiAzan() {
  giliran++;
  setStatus('senyap');
  el?.pause();
}
