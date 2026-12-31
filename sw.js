/* Service worker DyePocket: cangkang aplikasi tersimpan agar cepat dibuka. Data selalu dari server. */
const VER = 'wipyd-v186';
const SHELL = ['./', 'index.html', 'page2.html', 'page3.html', 'page4.html', 'page5.html','chat.js?v=186','dyebot-cone-happy.png','dyebot-cone-thinking.png','dyebot-cone-sleepy.png','dyebot-cone-found.png','dyebot-wave-1.png','dyebot-wave-2.png','dyebot-wave-3.png','dyebot-wave-4.png', 'manifest.webmanifest', 'manifest-viewer.webmanifest', 'viewer.html', 'plan.html', 'manifest-planmesin.webmanifest', 'pc.html', 'manifest-pc.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VER).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VER).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (/script\.google(usercontent)?\.com$/.test(url.hostname)) return;   // panggilan API: jangan disentuh

  // Halaman: ambil terbaru dulu, jika offline pakai salinan
  if (req.mode === 'navigate') {
    const key = /page2\.html$/.test(url.pathname) ? 'page2.html' : /page3\.html$/.test(url.pathname) ? 'page3.html' : /page4\.html$/.test(url.pathname) ? 'page4.html' : /page5\.html$/.test(url.pathname) ? 'page5.html' : 'index.html';   // Home, Page 2 dan Page 3 disimpan terpisah
    e.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(VER).then((c) => c.put(key, copy));
        return res;
      }).catch(() => caches.match(key).then((r) => r || caches.match('./')))
    );
    return;
  }

  // File statis dan pustaka (font, ZXing): pakai salinan, perbarui di belakang layar
  e.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req).then((res) => {
        if (res && (res.ok || res.type === 'opaque')) {
          const copy = res.clone();
          caches.open(VER).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
