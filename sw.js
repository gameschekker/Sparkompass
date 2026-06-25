// Bei jeder Aktualisierung der App diese Versionsnummer erhöhen (v1 -> v2 ...),
// damit das iPhone die neue Version lädt und nicht die alte aus dem Cache.
const CACHE = 'sparkompass-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  // Live-Kursabfragen (Twelve Data) NICHT cachen – immer frisch aus dem Netz holen.
  if (url.origin !== location.origin) return;
  // App-Dateien: erst Cache, sonst Netz (offline-fähig).
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
