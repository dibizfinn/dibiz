// Service worker do Clube do livro: guarda o app para abrir sem internet.
const CACHE = 'clube-do-livro-v15';
const FILES = ['./', './index.html', './manifest.webmanifest', './icons/icon-192-v2.png', './icons/icon-512-v2.png',
  './icons/maskable-512-v2.png', './icons/apple-touch-icon-v2.png', './icons/favicon-32-v2.png',
  './covers/t01.jpg','./covers/t02.jpg','./covers/t03.jpg','./covers/t04.jpg','./covers/t05.jpg',
  './covers/t06.jpg','./covers/t07.jpg','./covers/t08.jpg','./covers/t09.jpg','./covers/t10.jpg'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('clube-do-livro-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(r => r || fetch(req)));
});
