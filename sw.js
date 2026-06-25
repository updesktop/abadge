const CACHE_NAME = 'messenger-v5';
const ASSETS = [
    '/',
    'index.html',
    'style.css',
    'manifest.json',
    'notification.mp3'
];

self.addEventListener('install', e => {
    e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
    self.skipWaiting();
});

self.addEventListener('activate', e => {
    e.waitUntil(clients.claim());
});

self.addEventListener('fetch', e => {
    e.respondWith(caches.match(e.request).then(c => c || fetch(e.request)));
});

self.addEventListener('message', e => {
    if (!e.data) return;

    if (e.data.type === 'SET_BADGE') {
        if (self.registration.setAppBadge) {
            e.data.count > 0 
                ? self.registration.setAppBadge(e.data.count)
                : self.registration.clearAppBadge();
        }
    }

    if (e.data.type === 'SHOW_NOTIFICATION') {
        self.registration.showNotification(e.data.title, {
            body: e.data.body,
            icon: '/icons/icon-192x192.png',
            data: { url: e.data.url }
        });
    }
});

self.addEventListener('notificationclick', e => {
    e.notification.close();
    e.waitUntil(clients.openWindow(e.notification.data.url));
});