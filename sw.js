// ImmoPilot : fonctionne hors connexion. Changez VERSION à chaque livraison.
const VERSION = 'immopilot-2.5.1';
const FICHIERS = ['./', 'index.html', 'manifest.webmanifest', 'vendor/pdfjs/pdf.min.js', 'vendor/fonts/inter-latin-wght-normal.woff2', 'vendor/fonts/inter-latin-ext-wght-normal.woff2', 'vendor/pdfjs/pdf.worker.min.js',
  'icons/apple-touch-icon.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/icon-maskable-192.png', 'icons/favicon-32.png', 'icons/favicon-16.png', 'favicon.ico'];
// Installation : chaque fichier est demandé au serveur (pas au cache du navigateur), pour ne jamais mélanger deux versions.
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION)
  .then(c => Promise.all(FICHIERS.map(f => fetch(new Request(f, { cache: 'reload' })).then(r => { if (!r.ok) throw new Error(f); return c.put(f, propre(r)) }))))
  .then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== VERSION).map(n => caches.delete(n)))).then(() => self.clients.claim())));
// Safari refuse d'afficher une page servie par le service worker si la réponse garde la trace d'une redirection : on la recopie.
function propre(res) {
  if (!res.redirected) return res;
  return res.blob().then(b => new Response(b, { status: res.status, statusText: res.statusText, headers: res.headers }));
}
const pageLocale = () => caches.open(VERSION).then(c => c.match('index.html').then(m => m || c.match('./')));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  // La page : copie locale d'abord, pour démarrer tout de suite, avec ou sans réseau.
  // La mise à jour se télécharge en arrière-plan et s'applique à l'ouverture suivante.
  if (r.mode === 'navigate') {
    const reseau = fetch(r, { cache: 'no-store' });
    const maj = reseau.then(res => { if (res.ok && res.type === 'basic') return Promise.resolve(propre(res.clone())).then(p => caches.open(VERSION).then(x => x.put('index.html', p))) });
    e.waitUntil(maj.catch(() => {}));
    e.respondWith(pageLocale().then(m => m || reseau.then(res => propre(res.clone()))).catch(() => pageLocale().then(m => m || Response.error())));
    return;
  }
  // Autres fichiers : copie locale d'abord ; l'OCR (vendor/tesseract) est mis en cache à la première utilisation.
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(m => m || fetch(r).then(res => {
    if (res.ok && new URL(r.url).pathname.includes('/vendor/')) { const c = res.clone(); caches.open(VERSION).then(x => x.put(r, c)) }
    return res;
  })));
});
