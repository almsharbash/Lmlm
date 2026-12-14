self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json(); } catch {}
  const isCall = (d.tag || '').startsWith('call-');
  const opts = {
    body: d.body || '',
    tag: d.tag || 'lmlm',
    icon: 'icon-192.png',
    badge: 'icon-192.png',
    silent: false,
    renotify: true,
    vibrate: isCall ? [400, 200, 400, 200, 400, 200, 400] : [200, 100, 200],
    requireInteraction: isCall,
    data: { url: d.url || './' },
  };
  e.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const visible = wins.some(w => w.visibilityState === 'visible');
    if (visible) {
      // التطبيق مفتوح: الإشعار يظهر داخل التطبيق فقط، لكن يجب إظهار إشعار ثم إغلاقه لأن المتصفح يشترط ذلك
      await self.registration.showNotification(d.title || 'LMLM', { ...opts, silent: true, vibrate: undefined, requireInteraction: false });
      const list = await self.registration.getNotifications({ tag: opts.tag });
      list.forEach(n => n.close());
      return;
    }
    await self.registration.showNotification(d.title || 'LMLM', opts);
  })());
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of all) { if ('focus' in c) return c.focus(); }
    return self.clients.openWindow(e.notification.data?.url || './');
  })());
});
