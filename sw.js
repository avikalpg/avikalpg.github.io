// Service worker for avikalpg.github.io.
// Network-first: visitors always get the latest version when online. Every
// same-origin page and file they load is cached, so pages they've already
// visited still open offline.
const CACHE_NAME = 'site-v1';
const OFFLINE_FALLBACK = '/';

self.addEventListener('install', function (event) {
	event.waitUntil(
		caches.open(CACHE_NAME).then(function (cache) {
			return cache.add(OFFLINE_FALLBACK);
		}).then(function () {
			return self.skipWaiting();
		})
	);
});

self.addEventListener('activate', function (event) {
	event.waitUntil(
		caches.keys().then(function (names) {
			return Promise.all(names
				.filter(function (name) { return name !== CACHE_NAME; })
				.map(function (name) { return caches.delete(name); }));
		}).then(function () {
			return self.clients.claim();
		})
	);
});

self.addEventListener('fetch', function (event) {
	const request = event.request;
	// Leave cross-origin requests (analytics, counters, CDNs) to the browser.
	if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) {
		return;
	}

	event.respondWith(
		fetch(request).then(function (response) {
			if (response.ok) {
				const copy = response.clone();
				caches.open(CACHE_NAME).then(function (cache) { cache.put(request, copy); });
			}
			return response;
		}).catch(function () {
			return caches.match(request).then(function (cached) {
				if (cached) return cached;
				if (request.mode === 'navigate') return caches.match(OFFLINE_FALLBACK);
				return Response.error();
			});
		})
	);
});
