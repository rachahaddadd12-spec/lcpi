const CACHE = 'lcpi-web-4bb003d37d', APP = './';
self.addEventListener('install', ev => ev.waitUntil(
  caches.open(CACHE).then(c => c.addAll([APP, 'manifest.json', 'icon-192.png', 'icon-512.png'])).then(() => self.skipWaiting())));
self.addEventListener('activate', ev => ev.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('lcpi-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', ev => {
  if (ev.request.method !== 'GET' || new URL(ev.request.url).origin !== location.origin) return;
  if (ev.request.mode === 'navigate') {
    // Newest page when the signal is good; the saved page after 3 seconds or when offline.
    ev.respondWith((async () => {
      const saved = await caches.match(APP, {cacheName: CACHE});
      const net = fetch(ev.request);
      if (!saved) return net;
      const wait = new Promise(r => setTimeout(() => r(saved), 3000));
      return Promise.race([net.then(r => r.ok ? r : saved).catch(() => saved), wait]);
    })());
  } else ev.respondWith(caches.match(ev.request, {cacheName: CACHE}).then(r => r || fetch(ev.request)));
});