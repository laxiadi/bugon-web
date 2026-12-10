// PH-29 Service Worker: network-first for HTML, cache-first for assets, versioned cache.
// All URLs are relative to this file so it works under any base (e.g. GitHub Pages /bugon-web/).
const CACHE_PREFIX = 'bugon-pwa-';
const DEFAULT_VERSION = 'ph29-1';
const VERSION = new URL(self.location.href).searchParams.get('v') || DEFAULT_VERSION;
const CACHE_NAME = CACHE_PREFIX + VERSION;
const PRECACHE = ['./', './index.html', './manifest.webmanifest'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.all(
          PRECACHE.map((path) => cache.add(new URL(path, self.location.href).href).catch(() => undefined)),
        ),
      )
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  );
});

function isHtmlRequest(request) {
  if (request.mode === 'navigate') return true;
  const accept = request.headers.get('accept') || '';
  return accept.includes('text/html');
}

function cacheable(response) {
  return response && response.ok && (response.type === 'basic' || response.type === 'default');
}

// A superseded worker must not recreate its deleted cache, so only touch CACHE_NAME while it exists.
async function lookup(request, options) {
  if (!(await caches.has(CACHE_NAME))) return undefined;
  return (await caches.open(CACHE_NAME)).match(request, options);
}

async function store(request, response) {
  if (!cacheable(response) || !(await caches.has(CACHE_NAME))) return;
  await (await caches.open(CACHE_NAME)).put(request, response);
}

async function networkFirst(request) {
  try {
    const response = await fetch(request);
    await store(request, response.clone());
    return response;
  } catch (err) {
    const hit =
      (await lookup(request, { ignoreSearch: true })) ||
      (await lookup(new URL('./index.html', self.location.href).href)) ||
      (await lookup(new URL('./', self.location.href).href));
    if (hit) return hit;
    throw err;
  }
}

async function cacheFirst(request) {
  const hit = await lookup(request);
  if (hit) return hit;
  const response = await fetch(request);
  await store(request, response.clone());
  return response;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(isHtmlRequest(request) ? networkFirst(request) : cacheFirst(request));
});

self.addEventListener('message', (event) => {
  if (event.data === 'bugon-pwa:version' && event.source) event.source.postMessage({ cache: CACHE_NAME });
});
