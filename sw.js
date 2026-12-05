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
		}).then(cacheOpenPages)
	);
});

// The page that registered this worker finished loading before the worker
// existed, so it never went through the fetch handler. Cache it now so the
// first page someone visits also works offline.
function cacheOpenPages() {
	return self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (clients) {
		const urls = clients
			.map(function (client) { return client.url.split('#')[0]; })
			.filter(function (url) { return new URL(url).origin === self.location.origin; });
		return caches.open(CACHE_NAME).then(function (cache) {
			return Promise.all(urls.map(function (url) {
				return cache.add(url).catch(function () { /* offline or gone; skip */ });
			}));
		});
	});
}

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
				// Keep the worker alive until the copy is stored.
				event.waitUntil(caches.open(CACHE_NAME).then(function (cache) {
					return cache.put(request, copy);
				}));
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
