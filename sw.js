const CACHE_NAME = 'scheda-panatta-v1.0.2';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/img/hip-thrust.jpg',
  './assets/img/horizontal-leg-press.jpg',
  './assets/img/seated-leg-curl.jpg',
  './assets/img/lat-pulldown.jpg',
  './assets/img/vertical-chest.jpg',
  './assets/img/triceps-station.jpg',
  './assets/img/power-squat.jpg',
  './assets/img/master-gluteus.jpg',
  './assets/img/abductor-seated.jpg',
  './assets/img/rowing-machine.jpg',
  './assets/img/deltoid-machine.jpg',
  './assets/img/cable-curl.jpg',
  './assets/img/leg-press-bridge.jpg',
  './assets/img/standing-abductor.jpg',
  './assets/img/peck-back.jpg',
  './assets/img/crunch-machine.jpg',
  './assets/img/treadmill.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  const isImage = url.pathname.endsWith('.jpg') || url.pathname.endsWith('.png');

  if (isImage) {
    // Cache-first for Panatta images (fast & offline)
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((res) => {
          if (res && res.status === 200 && res.type === 'basic') {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return res;
        }).catch(() => cached);
      })
    );
    return;
  }

  // Network-first for HTML/CSS/JS so updates from GitHub Pages appear immediately (with offline cache fallback)
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
