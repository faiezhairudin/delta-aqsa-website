/* Service worker DELTA AQ SAR: peringatan masuk waktu solat (Web Push) dan klik notifikasi. */

const PRAYERS = [
  ['subuh', 'Subuh'],
  ['zohor', 'Zohor'],
  ['asar', 'Asar'],
  ['maghrib', 'Maghrib'],
  ['isyak', 'Isyak'],
];
const MY_OFFSET_MS = 8 * 3600 * 1000;

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

const myDateKey = (d) => new Date(d.getTime() + MY_OFFSET_MS).toISOString().slice(0, 10);
const atMyTime = (dateKey, hhmm) => new Date(Date.parse(`${dateKey}T${hhmm}:00Z`) - MY_OFFSET_MS);
const formatTime = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  const suffix = h < 12 ? 'pagi' : h < 14 ? 'tengah hari' : h < 19 ? 'petang' : 'malam';
  return `${h % 12 === 0 ? 12 : h % 12}:${String(m).padStart(2, '0')} ${suffix}`;
};

/** Waktu solat yang paling baru masuk (dalam 45 minit lepas). */
async function currentPrayer() {
  try {
    const res = await fetch('/api/waktu-solat', { cache: 'no-store' });
    const data = await res.json();
    const now = new Date();
    const today = data.days.find((d) => d.date === myDateKey(now));
    if (!today) return null;
    let found = null;
    for (const [key, label] of PRAYERS) {
      const at = atMyTime(today.date, today[key]);
      if (at <= now && now - at <= 45 * 60 * 1000) found = { label, time: today[key] };
    }
    return found;
  } catch {
    return null;
  }
}

self.addEventListener('push', (event) => {
  event.waitUntil(
    currentPrayer().then((p) =>
      self.registration.showNotification(p ? `Dah masuk waktu ${p.label}` : 'Dah masuk waktu solat', {
        body: p ? `${formatTime(p.time)} · Shah Alam. Jom solat, semoga diterima.` : 'Shah Alam. Jom solat, semoga diterima.',
        icon: '/icon-192.png',
        badge: '/favicon-96.png',
        tag: 'waktu-solat',
        renotify: true,
        vibrate: [300, 150, 300],
        data: { url: '/waktu-solat' },
      }),
    ),
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || '/waktu-solat';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((wins) => {
      for (const w of wins) {
        if ('focus' in w) {
          return w.focus().then((c) => (c && c.navigate ? c.navigate(url).catch(() => c) : c));
        }
      }
      return self.clients.openWindow(url);
    }),
  );
});
