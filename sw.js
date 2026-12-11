self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open('lexar-v1').then((c) => c.addAll(['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png']))
  );
});
self.addEventListener('fetch', (e) => {
  e.respondWith(caches.match(e.request).then((res) => res || fetch(e.request)));
});