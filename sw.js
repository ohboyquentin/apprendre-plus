/*
 * Service worker : permet d'utiliser Apprendre+ hors ligne.
 * Stratégie « réseau d'abord » : avec Internet, on charge toujours la dernière version
 * (et on la garde en mémoire) ; sans Internet, on sert la copie enregistrée.
 * Si tu ajoutes un fichier au site, ajoute-le aussi à la liste FILES ci-dessous.
 */
const CACHE = 'apprendre-plus-v11';
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/style.css',
  'js/chessboard.js',
  'js/cube.js',
  'js/music.js',
  'js/poker.js',
  'js/go.js',
  'js/morse.js',
  'js/japanese.js',
  'js/mental.js',
  'js/guitar.js',
  'js/piano.js',
  'js/courses/echecs.js',
  'js/courses/geoguessr.js',
  'js/courses/rubiks.js',
  'js/courses/musique.js',
  'js/courses/poker.js',
  'js/courses/go.js',
  'js/courses/morse.js',
  'js/courses/japonais.js',
  'js/courses/calcul.js',
  'js/courses/guitare.js',
  'js/courses/piano.js',
  'js/data/ouvertures.js',
  'js/review.js',
  'js/badges.js',
  'js/backup.js',
  'js/app.js',
  'icons/apple-touch-icon.png',
  'icons/favicon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png'
];

// Installation : on télécharge tout le site d'un coup pour qu'il marche hors ligne
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

// Activation : on supprime les anciennes versions du cache
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  const fromCache = () => caches.match(req, { ignoreSearch: true })
    .then(hit => hit || (req.mode === 'navigate' ? caches.match('index.html') : undefined));
  const network = fetch(req).then(res => {
    if (res.ok) {
      const copy = res.clone();
      caches.open(CACHE).then(cache => cache.put(req, copy));
    }
    return res;
  });
  // Réseau trop lent (mauvais signal) : au bout de 4 s, on sert la copie enregistrée
  const slow = new Promise(r => setTimeout(r, 4000)).then(fromCache).then(hit => hit || network);
  event.respondWith(
    Promise.race([network, slow])
      .catch(() => fromCache().then(hit => hit || Response.error()))
  );
});
