const CACHE = 'lmlm-shell-v3';
const SHELL = ['index.html', 'app.js', 'manifest.json', 'icon-192.png', 'icon-512.png', 'chat-bg.jpg'];
const CDN = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.110.1/+esm';
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    for (const f of SHELL) { try { await c.add(new Request(f, { cache: 'reload' })); } catch {} }
    try { await c.add(new Request(CDN, { mode: 'cors' })); } catch {}
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname === 'cdn.jsdelivr.net') {
    e.respondWith((async () => {
      const c = await caches.open(CACHE);
      const hit = await c.match(req.url);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok) c.put(req.url, res.clone());
      return res;
    })());
    return;
  }
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('version.json')) return;
  const name = url.pathname.split('/').pop();
  const isNav = req.mode === 'navigate' || name === '';
  const isShell = isNav || name === 'index.html' || SHELL.includes(name);
  if (!isShell) return;
  const indexKey = url.pathname.replace(/[^/]*$/, 'index.html');
  const key = isNav ? indexKey : url.pathname;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    try {
      const res = await fetch(req);
      if (res.ok) c.put(key, res.clone());
      return res;
    } catch {
      return (await c.match(key, { ignoreSearch: true })) || (await c.match(indexKey, { ignoreSearch: true })) || Response.error();
    }
  })());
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
