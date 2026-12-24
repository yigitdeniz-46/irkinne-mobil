// IRKINNE telefon ekranı: yalnız kendi dosyalarını saklar; GitHub istekleri (kutu) hiç saklanmaz.
const CACHE = 'irkinne-telefon-6cd9012d089643c1';
const SHELL = ["./","manifest.webmanifest","simge-192.png","simge-512.png"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // Önce ağ (güncel sürüm), ağ yoksa saklanan kopya.
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); } return r; })
    .catch(() => caches.match(e.request, {ignoreSearch: true}).then(r => r || caches.match('./'))));
});
// Uygulama içi uyarıya basınca açık ekran öne gelir.
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.matchAll({type: 'window'}).then(cs => cs[0] ? cs[0].focus() : self.clients.openWindow('./'))); });
