/* M3DS Menus — service worker (v1.0.11)
   Réseau d'abord : on cherche toujours la dernière version en ligne (index.html, prix.json…),
   la copie en cache ne sert que si le réseau ne répond pas (hors ligne ou plus de 3 s). */
const CACHE = 'm3ds-menus-v1.0.11';
const FICHIERS = ['./', 'index.html', 'prix.json', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
const DELAI = 3000;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => Promise.all(FICHIERS.map(f => fetch(f, {cache: 'no-cache'}).then(r => r.ok && c.put(f, r)).catch(() => {}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('m3ds-menus-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

function cle(req) {
  const u = new URL(req.url);
  u.search = ''; u.hash = '';
  return req.mode === 'navigate' ? new URL('./', self.registration.scope).href : u.href;
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const k = cle(req);
  /* le réseau est toujours interrogé (revalidation, jamais l'ancien cache HTTP) et met le cache à jour */
  const reseau = fetch(req.url, {cache: 'no-cache', credentials: 'same-origin'}).then(r => {
    if (r.ok) { const copie = r.clone(); caches.open(CACHE).then(c => c.put(k, copie)); }
    return r;
  });
  e.waitUntil(reseau.catch(() => {}));
  e.respondWith(new Promise(resolve => {
    let fini = false;
    const depuisCache = () => caches.match(k).then(r => r || (req.mode === 'navigate' ? caches.match(new URL('index.html', self.registration.scope).href) : null));
    const minuteur = setTimeout(() => depuisCache().then(r => { if (r && !fini) { fini = true; resolve(r); } }), DELAI);
    reseau.then(r => { if (!fini) { fini = true; clearTimeout(minuteur); resolve(r); } })
      .catch(() => depuisCache().then(r => { if (!fini) { fini = true; clearTimeout(minuteur); resolve(r || Response.error()); } }));
  }));
});
