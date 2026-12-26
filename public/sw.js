/* Service worker DELTA AQ SAR: peringatan azan dan tahajud (Web Push) dan klik notifikasi. */

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

/** Isi notifikasi ditentukan pelayan: waktu apa yang baru masuk, amalannya, dan pilihan tahajud telefon ini. */
async function notisSemasa() {
  try {
    const sub = await self.registration.pushManager.getSubscription();
    const res = await fetch('/api/push/semasa', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ endpoint: sub && sub.endpoint }),
      cache: 'no-store',
    });
    return res.ok ? (await res.json()).notis : null;
  } catch {
    return null;
  }
}

self.addEventListener('push', (event) => {
  event.waitUntil(
    notisSemasa().then((n) => {
      // Push mesti sentiasa paparkan notifikasi (syarat pelayar), walaupun isi gagal diambil.
      const notis = n || { title: 'Peringatan waktu solat', body: 'Tekan untuk lihat waktu solat zon Klang.', url: '/waktu-solat', tag: 'waktu-solat' };
      return self.registration.showNotification(notis.title, {
        body: notis.body,
        icon: '/icon-192.png',
        badge: '/favicon-96.png',
        tag: notis.tag,
        renotify: true,
        vibrate: [300, 150, 300, 150, 300],
        data: { url: notis.url },
      });
    }),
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
