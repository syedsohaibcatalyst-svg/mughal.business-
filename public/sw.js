const CACHE = 'al-mughal-shell-v4';
const SHELL = ['/', '/profile', '/turkiye', '/services', '/projects', '/contact'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('al-mughal-') && key !== CACHE).map(key => caches.delete(key)))));
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.endsWith('.mp4') || url.pathname.endsWith('.pdf')) return;

  const isShell = request.mode === 'navigate' || SHELL.includes(url.pathname);
  const isVersioned = /\/assets\/[^/]+-[A-Za-z0-9_-]+\.(js|css)$/.test(url.pathname);
  if (!isShell && !isVersioned && !url.pathname.startsWith('/images/')) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(request);
    const update = fetch(request).then(response => {
      if (response.ok && response.type === 'basic') cache.put(request, response.clone());
      return response;
    }).catch(() => cached);
    event.waitUntil(update.then(() => undefined));
    // Prefer the current HTML on every online navigation so route aliases and
    // deployments update immediately; keep the cached document as the offline fallback.
    return request.mode === 'navigate' ? update : cached || update;
  })());
});
