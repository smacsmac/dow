/* Cogitator service worker: keeps the app usable without internet.
   - the app itself (index.html, codex.json, icons) is stored on install and
     refreshed from the network whenever it is reachable;
   - game pictures (img/) are served from the "offline pictures" store when
     the player downloaded them in Settings, otherwise from the network. */
const SHELL = 'cog-shell-v3';
const IMG = 'cog-img-v1';
const FONTS = 'cog-fonts-v1';
const FILES = ['./', 'index.html', 'codex.json', 'manifest.webmanifest', 'manifest-nav.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => (k.startsWith('cog-shell-') && k !== SHELL) || (k.startsWith('cog-fonts-') && k !== FONTS)).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

/* network first (with a time limit), stored copy when offline */
function fresh(req, key) {
  return caches.open(SHELL).then((c) => {
    const net = fetch(req).then((r) => { if (r.ok) c.put(key || req, r.clone()); return r; });
    net.catch(() => {});
    const late = new Promise((res) => setTimeout(() => c.match(key || req, { ignoreSearch: true }).then((m) => m && res(m)), 4000));
    return Promise.race([net, late]).catch(() => c.match(key || req, { ignoreSearch: true }).then((m) => m || net));
  });
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    const path = url.pathname.slice(new URL(self.registration.scope).pathname.length);
    if (req.mode === 'navigate' || path === '' || path === 'index.html') { e.respondWith(fresh(req, 'index.html')); return; }
    if (path === 'codex.json') { e.respondWith(fresh(req)); return; }
    if (path.startsWith('img/')) {
      e.respondWith(caches.open(IMG).then((c) => c.match(req, { ignoreSearch: true })).then((m) => m || fetch(req)));
      return;
    }
    if (FILES.includes(path)) { e.respondWith(caches.match(req, { ignoreSearch: true }).then((m) => m || fetch(req))); }
    return;
  }
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(FONTS).then((c) => c.match(req).then((m) => {
      const net = fetch(req).then((r) => { if (r.ok) c.put(req, r.clone()); return r; });
      return m || net;
    })));
  }
});
