/**
 * Peringatan masuk waktu solat di pelayar: Web Push (sampai walaupun laman ditutup) dan
 * bunyi loceng bila laman sedang dibuka.
 */

const FLAG = 'peringatan-solat';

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

function keyToBytes(base64url: string) {
  const b64 = (base64url + '='.repeat((4 - (base64url.length % 4)) % 4)).replace(/-/g, '+').replace(/_/g, '/');
  return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
}

export const registerServiceWorker = () => navigator.serviceWorker.register('/sw.js');

/**
 * Hidupkan peringatan. Pulangkan:
 * - 'penuh': notifikasi sampai walaupun laman ditutup
 * - 'laman-sahaja': push gagal, tetapi bunyi + notifikasi bila laman dibuka masih berfungsi
 * - 'ditolak': pengguna tidak benarkan notifikasi
 */
export async function enable(): Promise<'penuh' | 'laman-sahaja' | 'ditolak'> {
  unlockAudio();
  const permission = await Notification.requestPermission();
  if (permission !== 'granted') return 'ditolak';
  setFlag(true);
  try {
    const reg = await registerServiceWorker();
    await navigator.serviceWorker.ready;
    const res = await fetch('/api/push');
    if (!res.ok) return 'laman-sahaja';
    const { publicKey } = (await res.json()) as { publicKey: string };
    const existing = await reg.pushManager.getSubscription();
    const sub =
      existing ??
      (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyToBytes(publicKey) }));
    const saved = await fetch('/api/push', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ endpoint: sub.endpoint }),
    });
    return saved.ok ? 'penuh' : 'laman-sahaja';
  } catch (error) {
    console.warn('Langganan push gagal', error);
    return 'laman-sahaja';
  }
}

/**
 * Keadaan sebenar langganan push bila laman dibuka semula. Jika ada, hantar semula ke pelayan
 * (supaya pelayan tidak terlepas) dan pulangkan true.
 */
export async function hasActiveSubscription(): Promise<boolean> {
  try {
    const reg = await navigator.serviceWorker.getRegistration();
    const sub = await reg?.pushManager.getSubscription();
    if (!sub) return false;
    const saved = await fetch('/api/push', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ endpoint: sub.endpoint }),
    });
    return saved.ok;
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

/** Notifikasi + bunyi bila laman sedang dibuka dan waktu baru masuk. */
export async function alertNow(label: string, time: string) {
  playChime();
  try {
    const reg = await navigator.serviceWorker?.getRegistration();
    await reg?.showNotification(`Dah masuk waktu ${label}`, {
      body: `${time} · zon Klang. Jom solat, semoga diterima.`,
      icon: '/icon-192.png',
      badge: '/favicon-96.png',
      tag: 'waktu-solat',
      data: { url: '/waktu-solat' },
    });
  } catch {
    /* abaikan */
  }
}
