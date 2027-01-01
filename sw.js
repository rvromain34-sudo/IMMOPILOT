// ImmoPilot : fonctionne hors connexion. Changez VERSION à chaque livraison.
const VERSION = 'immopilot-2.16.10';
const FICHIERS = ['./', 'index.html', 'manifest.webmanifest', 'vendor/pdfjs/pdf.min.js', 'vendor/fonts/inter-latin-wght-normal.woff2', 'vendor/fonts/inter-latin-ext-wght-normal.woff2', 'vendor/pdfjs/pdf.worker.min.js',
  'icons/apple-touch-icon.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/icon-maskable-192.png', 'icons/favicon-32.png', 'icons/favicon-16.png', 'favicon.ico'];
// Installation : chaque fichier est demandé au serveur (pas au cache du navigateur), pour ne jamais mélanger deux versions.
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION)
  .then(c => Promise.all(FICHIERS.map(f => fetch(new Request(f, { cache: 'reload' })).then(r => { if (!r.ok) throw new Error(f); return c.put(f, propre(r)) }))))
  .then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== VERSION && n !== 'immopilot-cal').map(n => caches.delete(n)))).then(() => self.clients.claim())));
// Safari refuse d'afficher une page servie par le service worker si la réponse garde la trace d'une redirection : on la recopie.
function propre(res) {
  if (!res.redirected) return res;
  return res.blob().then(b => new Response(b, { status: res.status, statusText: res.statusText, headers: res.headers }));
}
const pageLocale = () => caches.open(VERSION).then(c => c.match('index.html').then(m => m || c.match('./')));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  // Échéances pour le Calendrier, préparées par l'app (méthode retenue en 2.6.2)
  const chemin = new URL(r.url).pathname;
  if (chemin.endsWith('/calendrier/echeances.ics')) { e.respondWith(caches.open('immopilot-cal').then(c => c.match(new URL('calendrier/echeances.ics', self.registration.scope).href)).then(m => m || new Response('Fichier introuvable. Revenez à ImmoPilot.', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }))); return; }
  if (chemin.endsWith('/calendrier/')) { e.respondWith(caches.open('immopilot-cal').then(c => c.match(new URL('calendrier/nombre', self.registration.scope).href)).then(m => m ? m.text() : '0').then(n => new Response(`<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Calendrier · ImmoPilot</title><style>body{font:17px -apple-system,system-ui,sans-serif;background:#f2f2f7;margin:0;padding:max(24px,env(safe-area-inset-top)) 20px 24px}a{display:block;text-align:center;padding:15px;border-radius:14px;text-decoration:none;font-weight:600;margin:12px 0}.p{background:#0a7cff;color:#fff}.s{background:#e4eefc;color:#0a7cff}p{color:#6c6c70}</style></head><body><h1>Ajouter au Calendrier</h1><p>${n} échéance(s) prête(s), avec un rappel 3 jours avant.</p><a class="p" href="echeances.ics">Ajouter au Calendrier</a><a class="s" href="../">Revenir à ImmoPilot</a><p>Si le texte du fichier s’affiche au lieu du Calendrier, fermez l’app (balayez-la vers le haut) puis rouvrez-la : rien n’est perdu.</p></body></html>`, { headers: { 'Content-Type': 'text/html; charset=utf-8' } }))); return; }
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
