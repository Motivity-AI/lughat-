'use strict';

const CACHE_NAME = 'lughat-app-v46';
const APP_SHELL = [
  './',
  './index.html',
  './styles.css',
  './analytics-config.js',
  './analytics-loader.js',
  './verify.html',
  './certificates/registry.json',
  './languages.json',
  './a1.js',
  './a2.js',
  './b1.js',
  './b2.js',
  './c1.js',
  './it-a1.js',
  './it-a2.js',
  './it-b1.js',
  './it-b2.js',
  './it-c1.js',
  './es-a1.js',
  './es-a2.js',
  './es-b1.js',
  './es-b2.js',
  './es-c1.js',
  './fr-a1.js',
  './fr-a2.js',
  './fr-b1.js',
  './fr-b2.js',
  './fr-c1.js',
  './de-a1.js',
  './de-a2.js',
  './de-b1.js',
  './de-b2.js',
  './de-c1.js',
  './tr-a1.js',
  './tr-a2.js',
  './tr-b1.js',
  './tr-b2.js',
  './tr-c1.js',
  './ru-a1.js',
  './ru-a2.js',
  './ru-b1.js',
  './ru-b2.js',
  './ru-c1.js',
  './sw-a1.js',
  './sw-a2.js',
  './sw-b1.js',
  './sw-b2.js',
  './sw-c1.js',
  './speech-engine.js',
  './locale-core.js',
  './course-registry.js',
  './learner-store.js',
  './backup-integrity.js',
  './course-session.js',
  './language-runtime.js',
  './placement-engine.js',
  './placement-skill-evidence.js',
  './placement-reconciliation.js',
  './placement-receptive-assessment.js',
  './adaptive-coach.js',
  './adaptive-outcomes.js',
  './adaptive-trends.js',
  './adaptive-weekly.js',
  './adaptive-session-plan.js',
  './conversation-coach.js',
  './conversation-session.js',
  './conversation-review.js',
  './conversation-mode.js',
  './conversation-flow.js',
  './conversation-outcomes.js',
  './conversation-practice.js',
  './manifest.webmanifest',
  './icon.svg',
  './icon-maskable.svg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key.startsWith('lughat-app-') && key !== CACHE_NAME)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put('./index.html', copy));
          }
          return response;
        })
        .catch(() => caches.match('./index.html').then(cached => cached || caches.match('./')))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;
      return fetch(request).then(response => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
