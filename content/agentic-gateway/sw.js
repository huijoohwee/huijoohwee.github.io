// Generated deterministic offline Service Worker for Agentic Gateway references.
const CACHE_NAME = 'gateway-references-pin-f11c5d00c1bd4a4e';
const APP_ROOT = "/agentic-gateway/";
const PRECACHE_URLS = ["/agentic-gateway/","/agentic-gateway/manifest.webmanifest","/agentic-gateway/icons/icon-any.svg","/agentic-gateway/icons/icon-maskable.svg","/agentic-gateway/reference-view.css","/agentic-gateway/reference-view.mjs","/agentic-gateway/resolver.mjs","/agentic-gateway/vendor/agentic-base/record-links.mjs","/agentic-gateway/transfer/browser-files.mjs","/agentic-gateway/transfer/record-export.mjs","/agentic-gateway/connectors/web-app-manifest.mjs","/agentic-gateway/connectors/web-app-capabilities.mjs","/agentic-gateway/shared/base.css","/agentic-gateway/shared/base.js","/agentic-gateway/references/index.json","/agentic-gateway/references/pin.json","/agentic-gateway/references/browse.json"];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    for (const path of PRECACHE_URLS) {
      const response = await fetch(path, { cache: 'no-cache' });
      if (response.status === 200) await cache.put(path, response.clone());
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith('gateway-references-') && key !== CACHE_NAME) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || request.headers.has('range')) return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const cacheKey = url.pathname === APP_ROOT.slice(0, -1) ? APP_ROOT : url.pathname;
  event.respondWith((async () => {
    try {
      const live = await fetch(request);
      if (live.status === 200 && PRECACHE_URLS.includes(cacheKey)) {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(cacheKey, live.clone());
      }
      return live;
    } catch {
      const cached = await caches.match(cacheKey);
      if (cached) return cached;
      if (request.mode === 'navigate') {
        const root = await caches.match(APP_ROOT);
        if (root) return root;
      }
      return new Response('Offline resource unavailable', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
  })());
});
