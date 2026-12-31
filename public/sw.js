// Disputiq offline cache.
// HTML/navigation: network-first so visitors always get the newest page
// (and newest contacts) when online; cache is only an offline fallback.
// Static assets (hashed JS/CSS, images, fonts): cache-first.
const CACHE = 'disputiq-v2';
const PRECACHE = ['/', '/tools/', '/tools/grievance-directory/', '/tools/refund-letter/', '/tools/scam-checker/', '/tools/my-checklist/', '/manifest.webmanifest', '/icon.svg'];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function isHtmlRequest(request) {
  if (request.mode === 'navigate' || request.destination === 'document') return true;
  const accept = request.headers.get('accept') || '';
  return accept.includes('text/html');
}

function isStaticAsset(url, request) {
  if (url.pathname.startsWith('/_next/static/')) return true;
  if (['style', 'script', 'image', 'font'].includes(request.destination)) return true;
  return /\.(?:js|css|png|jpg|jpeg|gif|svg|webp|ico|woff2?|ttf)$/.test(url.pathname);
}

function putInCache(request, response) {
  if (!response || !response.ok || response.type !== 'basic') return response;
  const copy = response.clone();
  caches.open(CACHE).then((c) => c.put(request, copy)).catch(() => {});
  return response;
}

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;

  if (isHtmlRequest(e.request)) {
    // Network-first: fresh HTML (with current asset links) whenever online.
    e.respondWith(
      fetch(e.request)
        .then((res) => putInCache(e.request, res))
        .catch(() => caches.match(e.request).then((hit) => hit || caches.match('/')))
    );
    return;
  }

  if (isStaticAsset(url, e.request)) {
    // Cache-first: hashed assets never change under the same URL.
    e.respondWith(
      caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => putInCache(e.request, res)))
    );
    return;
  }

  // Everything else (manifest, data): network-first, cache fallback.
  e.respondWith(
    fetch(e.request)
      .then((res) => putInCache(e.request, res))
      .catch(() => caches.match(e.request))
  );
});
