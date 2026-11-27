// Service worker mínimo: permite instalar la plataforma como aplicación.
// No guarda nada en caché: siempre se carga la versión publicada y los datos nunca quedan en el teléfono.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
