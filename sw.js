const C = 'app-1', F = ['/', '/icono.png', '/manifest.webmanifest'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(F)).catch(() => {})); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
/* la página sale siempre de la red; la copia guardada solo si no hay conexión. Los datos no pasan por aquí */
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if(e.request.method !== 'GET' || u.origin !== location.origin || !F.includes(u.pathname)) return;
  e.respondWith((async () => {
    const c = await caches.open(C);
    try { const g = await fetch(u.pathname, {cache: 'no-cache', signal: AbortSignal.timeout(6000)}); if(!g.ok) throw 0; await c.put(u.pathname, g.clone()); return g; }
    catch { return await c.match(u.pathname) || Response.error(); }
  })());
});
self.addEventListener('push', e => {
  let n = {}; try { n = e.data.json().notification; } catch {}
  e.waitUntil(self.registration.showNotification(n.title || 'Monitor casa', {body: n.body || 'Aviso de glucosa: abre LibreLink.', lang: 'es', icon: '/icono.png'}));
});
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil((async () => { const v = await self.clients.matchAll({type: 'window'}); return v[0] ? v[0].focus() : self.clients.openWindow('/'); })()); });
