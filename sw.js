const CACHE_NAME = 'waetuo-v1';
const ASSETS = ['./', './index.html', './manifest.json', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request).catch(() => caches.match('./index.html')))
  );
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      if (list.length > 0) return list[0].focus();
      return self.clients.openWindow('./');
    })
  );
});

self.addEventListener('push', (e) => {
  const data = e.data ? (() => { try { return e.data.json(); } catch (_) { return { body: e.data.text() }; } })() : {};
  e.waitUntil(
    self.registration.showNotification(data.title || 'Waetuo — Pengingat Minum', {
      body: data.body || 'Waktunya minum air mineral 1 gelas (250 mL).',
      icon: './icons/icon-192.png',
      badge: './icons/icon-192.png'
    })
  );
});
