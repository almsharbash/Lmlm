const CACHE = 'lmlm-v3';
const SHELL = ['./', './index.html', './app.js', './manifest.json', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.allSettled(SHELL.map(u => c.add(u)));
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

// الشبكة أولاً لتصل التحديثات فوراً، والكاش احتياطي عند انقطاع الإنترنت
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return; // Supabase وغيره لا يُكاش

  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    try {
      const res = await fetch(e.request);
      if (res.ok) c.put(e.request, res.clone());
      return res;
    } catch {
      const hit = await c.match(e.request, { ignoreSearch: true });
      if (hit) return hit;
      if (e.request.mode === 'navigate') {
        return (await c.match('./index.html')) || Response.error();
      }
      return Response.error();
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
