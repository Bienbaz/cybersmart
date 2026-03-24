/**
 * CyberSmart AI Tutor — Service Worker
 * Enables basic offline support (PWA)
 */

const CACHE_NAME = 'cybersmart-v1';

// Files to cache for offline use
const CACHE_FILES = [
  '/',
  '/index.html',
  '/chat.html',
  '/quiz.html',
  '/learn.html',
  '/score.html',
  '/report.html',
  '/style.css',
  '/app.js',
  '/manifest.json',
  'https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap'
];

// Install: cache all core files
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(CACHE_FILES))
      .then(() => self.skipWaiting())
  );
});

// Activate: remove old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Fetch: serve from cache, fall back to network
self.addEventListener('fetch', event => {
  // Only cache GET requests
  if (event.request.method !== 'GET') return;

  // Don't cache OpenAI API calls
  if (event.request.url.includes('openai.com') || event.request.url.includes('anthropic.com')) return;

  event.respondWith(
    caches.match(event.request)
      .then(cached => cached || fetch(event.request)
        .then(response => {
          // Cache new successful responses for HTML/CSS/JS
          if (response.ok && ['text/html','text/css','application/javascript'].some(t =>
            (response.headers.get('content-type') || '').includes(t))) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
          }
          return response;
        })
      ).catch(() => {
        // Offline fallback — return index for navigation requests
        if (event.request.mode === 'navigate') {
          return caches.match('/index.html');
        }
      })
  );
});
