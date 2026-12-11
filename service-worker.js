/* The generated manifest is relative to this worker, including on GitHub Pages. */
importScripts('./precache-manifest.js');

const scope = new URL(self.registration.scope);
const prefix = `dream-1963:${scope.pathname}:`;
const cacheName = `${prefix}${self.DREAM_CACHE.version}`;
const assetURLs = self.DREAM_CACHE.files.map(file => new URL(file, scope).href);
const assets = new Set(assetURLs);
const homeURL = new URL('./index.html', scope).href;
const offlineURL = new URL('./offline.html', scope).href;

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    try {
      const cache = await caches.open(cacheName);
      await cache.addAll(assetURLs.map(url => new Request(url, {cache: 'reload'})));
    } catch (error) {
      // A partial download must not replace the previous, working lesson.
      await caches.delete(cacheName);
      throw error;
    }
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith(prefix) && name !== cacheName).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data?.type === 'ACTIVATE_UPDATE') {
    event.waitUntil(self.skipWaiting());
  }
  if (event.data?.type === 'OFFLINE_STATUS' && event.ports[0]) {
    event.waitUntil((async () => {
      const cache = await caches.open(cacheName);
      const stored = await Promise.all(assetURLs.map(url => cache.match(url)));
      event.ports[0].postMessage({
        version: self.DREAM_CACHE.version,
        cached: stored.filter(Boolean).length,
        total: assetURLs.length,
        bytes: self.DREAM_CACHE.bytes
      });
    })());
  }
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  // Never cache the video, external voices, fonts or another site's resources.
  if (request.method !== 'GET' || url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  url.search = '';
  url.hash = '';
  if (assets.has(url.href)) {
    event.respondWith((async () => {
      const cache = await caches.open(cacheName);
      const cached = await cache.match(url.href);
      if (cached) return cached;
      const response = await fetch(request);
      if (response.ok && response.type !== 'opaque') await cache.put(url.href, response.clone());
      return response;
    })());
    return;
  }
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try { return await fetch(request); }
      catch {
        const cache = await caches.open(cacheName);
        return await cache.match(url.pathname === scope.pathname ? homeURL : offlineURL)
          || new Response('Please reconnect to open this lesson.', {status: 503, headers: {'Content-Type': 'text/plain; charset=utf-8'}});
      }
    })());
  }
});
