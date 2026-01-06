const CACHE_NAME = 'cp-cache-v1';
const OFFLINE_URL = '/offline.html';
const ASSETS = [
  '/',
  '/index.html',
  '/offline.html',
  '/styles.css',
  '/nav.html',
  '/nav-loader.js',
  '/animations.js',
  '/sw-register.js',
  '/favicon.svg',
  '/about.html',
  '/services.html',
  '/gallery.html',
  '/contact.html'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    try { await cache.addAll(ASSETS); }
    catch(e){ console.warn('Some assets failed to cache', e); }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map(k => { if(k !== CACHE_NAME) return caches.delete(k); }));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  event.respondWith((async () => {
    try{
      const networkResp = await fetch(req);
      return networkResp;
    }catch(err){
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(req);
      if(cached) return cached;
      const offline = await cache.match(OFFLINE_URL);
      return offline || new Response('Offline', {status: 503, statusText: 'Offline'});
    }
  })());
});
