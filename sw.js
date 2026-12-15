// ImmoPilot : fonctionne hors connexion. Changez VERSION à chaque livraison.
const VERSION = 'immopilot-1.7.0';
const FICHIERS = ['./', 'index.html', 'manifest.webmanifest', 'vendor/pdfjs/pdf.min.js', 'vendor/fonts/inter-latin-wght-normal.woff2', 'vendor/fonts/inter-latin-ext-wght-normal.woff2', 'vendor/pdfjs/pdf.worker.min.js',
  'icons/apple-touch-icon.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/icon-maskable-192.png', 'icons/favicon-32.png', 'icons/favicon-16.png', 'favicon.ico'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== VERSION).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  // La page : réseau d'abord (pour recevoir les mises à jour), copie locale hors connexion.
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(VERSION).then(x => x.put('index.html', c)); return res })
      .catch(() => caches.match('index.html')));
    return;
  }
  // Autres fichiers : copie locale d'abord ; l'OCR (vendor/tesseract) est mis en cache à la première utilisation.
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => {
    if (res.ok && new URL(r.url).pathname.includes('/vendor/')) { const c = res.clone(); caches.open(VERSION).then(x => x.put(r, c)) }
    return res;
  })));
});
