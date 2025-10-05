const CACHE = 'energeticas-v2';
const ASSETS = [
  './',
  './index.html','./productos.html','./compras.html','./ventas.html','./historial.html','./reportes.html',
  './style.css','./manifest.json'
];

self.addEventListener('install', e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)));
});
self.addEventListener('activate', e=>{
  e.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', e=>{
  e.respondWith(caches.match(e.request).then(r=> r || fetch(e.request)));
});
