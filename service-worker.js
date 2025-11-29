// service-worker.js
const CACHE_NAME = 'notre-histoire-cache-v1';
const urlsToCache = [
    './couple_app.html',
    './manifest.json',
    // Ces fichiers seront mis en cache pour le fonctionnement hors ligne
];

self.addEventListener('install', event => {
    // Phase d'installation : met en cache les ressources essentielles
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('Service Worker: Fichiers mis en cache');
                return cache.addAll(urlsToCache);
            })
    );
});

self.addEventListener('fetch', event => {
    // Phase de récupération : sert les fichiers depuis le cache si possible
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                // Retourne la réponse du cache si trouvée
                if (response) {
                    return response;
                }
                // Sinon, va chercher la ressource sur le réseau
                return fetch(event.request);
            })
    );
});