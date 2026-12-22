self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let n = {}; try { n = e.data.json().notification; } catch {}
  e.waitUntil(self.registration.showNotification(n.title || 'Monitor casa', {body: n.body || 'Aviso de glucosa: abre LibreLink.', lang: 'es', icon: '/icono.png'}));
});
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.openWindow('/')); });
