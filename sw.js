// Menyimpan aplikasi di HP agar bisa dibuka tanpa sinyal. Naikkan VERSI setiap update.
const VERSI = 'sims-training-0.3.0-dev';
const BERKAS = ['./', 'index.html', 'config.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSI).then(c => Promise.allSettled(BERKAS.map(f => c.add(f)))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(k => Promise.all(k.filter(n => n.startsWith('sims-training-') && n !== VERSI).map(n => caches.delete(n))))
  .then(() => self.clients.claim())));
// jaringan dulu; kalau tidak ada sinyal pakai simpanan
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const salin = r.clone(); caches.open(VERSI).then(c => c.put(e.request, salin)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
