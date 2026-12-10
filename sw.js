/* Funcionamiento sin conexión: red primero, copia local como respaldo */
const CACHE = 'igp-v15';
const FILES = ['./', './index.html', './css/styles.css', './js/core.js', './js/content.js', './js/content-clase.js', './js/tools-clase.js', './js/tools.js', './js/lab.js', './js/auto.js', './js/taller.js', './js/learn.js', './js/practice.js', './js/app.js', './js/fx.js', './js/knowledge.js', './js/assistant.js', './manifest.webmanifest', './icon.svg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || e.request.headers.has('range') || /\.(mp4|webm)$/.test(new URL(e.request.url).pathname)) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok && new URL(e.request.url).origin === location.origin) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
