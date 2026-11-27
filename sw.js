/* IEM Vault — service worker sederhana (cache-first) */
var CACHE_NAME = 'iem-vault-v1';
var ASSETS = [
  'index.html',
  'styles.css',
  'app.js',
  'manifest.json'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(ASSETS);
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE_NAME; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(function (cached) {
      if (cached) return cached;
      return fetch(event.request).then(function (response) {
        // Cache salinan GET yang sukses untuk pemakaian offline berikutnya.
        if (response && response.ok && event.request.url.startsWith(self.location.origin)) {
          var copy = response.clone();
          caches.open(CACHE_NAME).then(function (cache) { cache.put(event.request, copy); });
        }
        return response;
      }).catch(function () {
        // Offline & tidak ada di cache: kembalikan index bila yang diminta halaman.
        if (event.request.mode === 'navigate') return caches.match('index.html');
        throw new Error('Offline dan tidak ada di cache');
      });
    })
  );
});
