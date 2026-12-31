// Naikkan angka versi setiap kali file aplikasi diubah.
const VERSI = 'kh-6';
const FILE = ['./', 'index.html', 'style.css', 'app.js', 'surat.js', 'excel.js', 'gambar.js', 'fonts/surat.ttf', 'fonts/surat-tebal.ttf', 'assets/kop-kota.jpg', 'assets/kop-kelurahan.jpg', 'config.js', 'manifest.webmanifest', 'assets/logo.png', 'assets/logo-lengkap.png', 'assets/icon-192.png', 'lib/qrcode.js', 'lib/jspdf.umd.min.js', 'lib/jspdf.plugin.autotable.min.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSI).then(c => c.addAll(FILE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('kh-') && x !== VERSI).map(x => caches.delete(x)))).then(() => self.clients.claim())));
// Hanya file aplikasi yang disimpan. Data warga dari server tidak pernah masuk ke sini.
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const s = r.clone(); caches.open(VERSI).then(c => c.put(u.origin + u.pathname, s)); } return r; })
    .catch(() => caches.match(u.origin + u.pathname).then(r => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
