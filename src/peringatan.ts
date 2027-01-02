/**
 * Peringatan masuk waktu solat di pelayar: Web Push (sampai walaupun laman ditutup) dan
 * azan bila laman sedang dibuka. Pelayar tidak benarkan push memainkan fail audio sendiri, jadi bila laman
 * ditutup telefon guna bunyi notifikasi biasa dan azan dimainkan selepas notifikasi ditekan.
 */
import { TAHAJUD_ASAL, parseTahajud } from './amalan';
import type { Notis, TahajudPilihan } from './amalan';
import { bukaKunciAzan, mainAzan } from './azan';
import type { JenisAudio } from './azan';

const FLAG = 'peringatan-solat';
const TAHAJUD_KEY = 'peringatan-tahajud';

export type PeringatanSupport = 'ok' | 'ios-perlu-skrin-utama' | 'tidak-disokong';

export function isIos() {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

export function isStandalone() {
  return (
    window.matchMedia?.('(display-mode: standalone)').matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

export function support(): PeringatanSupport {
  const hasPush = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  if (hasPush) return 'ok';
  // iPhone hanya benarkan notifikasi web selepas laman ditambah ke Skrin Utama.
  if (isIos() && !isStandalone()) return 'ios-perlu-skrin-utama';
  return 'tidak-disokong';
}

export const isOn = () => {
  try {
    return localStorage.getItem(FLAG) === '1' && 'Notification' in window && Notification.permission === 'granted';
  } catch {
    return false;
  }
};

const setFlag = (on: boolean) => {
  try {
    if (on) localStorage.setItem(FLAG, '1');
    else localStorage.removeItem(FLAG);
  } catch {
    /* abaikan */
  }
};

/** Pilihan tahajud yang disimpan di telefon ini (null = belum pernah dipilih). */
function savedTahajud(): TahajudPilihan | null {
  try {
    return parseTahajud(JSON.parse(localStorage.getItem(TAHAJUD_KEY) ?? 'null'));
  } catch {
    return null;
  }
}
export const getTahajud = () => savedTahajud() ?? TAHAJUD_ASAL;

/** Daftar langganan (dan pilihan tahajud, jika pernah dipilih) di pelayan. */
async function sendSubscription(endpoint: string) {
  const res = await fetch('/api/push', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ endpoint, tahajud: savedTahajud() }),
  });
  return res.ok;
}

/** Tukar pilihan tahajud. false = gagal disimpan di pelayan (pilihan lama dikekalkan). */
export async function setTahajud(pilihan: TahajudPilihan): Promise<boolean> {
  const lama = localStorage.getItem(TAHAJUD_KEY);
  try {
    localStorage.setItem(TAHAJUD_KEY, JSON.stringify(pilihan));
    const reg = await navigator.serviceWorker.getRegistration();
    const sub = await reg?.pushManager.getSubscription();
    // Tiada langganan push: pilihan tetap digunakan bila laman dibuka, dan dihantar bila langganan berjaya.
    if (!sub || (await sendSubscription(sub.endpoint))) return true;
  } catch {
    /* jatuh ke bawah */
  }
  if (lama === null) localStorage.removeItem(TAHAJUD_KEY);
  else localStorage.setItem(TAHAJUD_KEY, lama);
  return false;
}

function keyToBytes(base64url: string) {
  const b64 = (base64url + '='.repeat((4 - (base64url.length % 4)) % 4)).replace(/-/g, '+').replace(/_/g, '/');
  return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
}

export const registerServiceWorker = () => navigator.serviceWorker.register('/sw.js');

/** Langgan push (atau guna langganan sedia ada) dan daftar di pelayan. */
async function subscribe(): Promise<boolean> {
  const reg = await registerServiceWorker();
  await navigator.serviceWorker.ready;
  const existing = await reg.pushManager.getSubscription();
  if (existing) return sendSubscription(existing.endpoint);
  const res = await fetch('/api/push');
  if (!res.ok) return false;
  const { publicKey } = (await res.json()) as { publicKey: string };
  const sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyToBytes(publicKey) });
  return sendSubscription(sub.endpoint);
}

/**
 * Hidupkan peringatan. Pulangkan:
 * - 'penuh': notifikasi sampai walaupun laman ditutup
 * - 'laman-sahaja': push gagal, tetapi bunyi + notifikasi bila laman dibuka masih berfungsi
 * - 'ditolak': pengguna tidak benarkan notifikasi
 */
export async function enable(): Promise<'penuh' | 'laman-sahaja' | 'ditolak'> {
  unlockAudio();
  bukaKunciAzan();
  const permission = await Notification.requestPermission();
  if (permission !== 'granted') return 'ditolak';
  setFlag(true);
  try {
    return (await subscribe()) ? 'penuh' : 'laman-sahaja';
  } catch (error) {
    console.warn('Langganan push gagal', error);
    return 'laman-sahaja';
  }
}

/**
 * Keadaan sebenar langganan push bila laman dibuka semula. Hantar semula ke pelayan (supaya pelayan
 * tidak terlepas), dan langgan semula jika pelayar telah membuang langganan lama.
 */
export async function hasActiveSubscription(): Promise<boolean> {
  try {
    return await subscribe();
  } catch {
    return false;
  }
}

export async function disable() {
  setFlag(false);
  try {
    const reg = await navigator.serviceWorker.getRegistration();
    const sub = await reg?.pushManager.getSubscription();
    if (sub) {
      await fetch('/api/push', {
        method: 'DELETE',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ endpoint: sub.endpoint }),
      }).catch(() => undefined);
      await sub.unsubscribe();
    }
  } catch {
    /* abaikan */
  }
}

// ---------- Bunyi ----------

let audioCtx: AudioContext | null = null;

/** Pelayar hanya benarkan bunyi selepas pengguna tekan sesuatu; panggil ini dalam klik. */
export function unlockAudio() {
  try {
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;
    audioCtx ??= new Ctx();
    if (audioCtx.state === 'suspended') void audioCtx.resume();
    return audioCtx;
  } catch {
    return null;
  }
}

/** Bunyi loceng lembut tiga nada (dijana sendiri, tiada fail audio). */
export function playChime() {
  const ctx = unlockAudio();
  if (!ctx) return;
  const notes = [659.25, 783.99, 1046.5];
  notes.forEach((freq, i) => {
    for (const repeat of [0, 1.6]) {
      const start = ctx.currentTime + repeat + i * 0.35;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.35, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.4);
      osc.connect(gain).connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 1.5);
    }
  });
}

/** Notifikasi + bunyi (azan atau selawat; loceng jika disekat) bila laman sedang dibuka dan waktu baru masuk. */
export async function alertNow(notis: Notis, audio: JenisAudio) {
  void mainAzan(audio).then((ok) => !ok && playChime());
  try {
    const reg = await navigator.serviceWorker?.getRegistration();
    await reg?.showNotification(notis.title, {
      body: notis.body,
      icon: '/icon-192.png',
      badge: '/favicon-96.png',
      tag: notis.tag,
      data: { url: notis.url },
    });
  } catch {
    /* abaikan */
  }
}
