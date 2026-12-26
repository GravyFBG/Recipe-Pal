// Makes Gravy Suite installable and lets it open with no signal.
// The page itself: network first (so updates show up right away), saved copy when offline.
// Every app on gravyfbg.github.io shares one storage area, so this only ever clears its own old copies.
const CACHE = 'gravy-suite-v1.5';
const FONTS = 'gravy-suite-fonts';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'privacy.html', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('gravy-suite-') && k !== CACHE && k !== FONTS).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(FONTS).then(c => c.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      if (res.ok || res.type === 'opaque') c.put(e.request, res.clone()); return res;
    }))));
    return;
  }
  if (!e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true }).then(r => r || c.match('index.html')))));
});
