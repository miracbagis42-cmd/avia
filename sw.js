/* Uçak Bakım: çevrimdışı çalışma.
   Uygulama dosyaları: önce ağ, yoksa önbellek (güncellemeler hemen gelir).
   Kitap sayfaları (s/) ve fontlar: önce önbellek (bir kez açılan sayfa internetsiz de açılır). */
const V = 'ub-v1';
const SHELL = ['./', 'index.html', 'app.js', 'data.js', 'detail.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('ub-') && k !== V && k !== 'ub-pages').map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  const page = u.origin === location.origin && u.pathname.includes('/s/');
  const font = /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (page || font) {
    e.respondWith(caches.open('ub-pages').then(c => c.match(r).then(hit => hit || fetch(r).then(res => {
      if (res.ok || res.type === 'opaque') c.put(r, res.clone());
      return res;
    }))));
    return;
  }
  if (u.origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => {
    if (res.ok) caches.open(V).then(c => c.put(r, res.clone()));
    return res;
  }).catch(() => caches.match(r, {ignoreSearch: true}).then(hit => hit || caches.match('index.html'))));
});
