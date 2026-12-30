/* Rende l'app disponibile offline. Quando modifichi un file, cambia VERSION qui e APP_VERSION in app.js:
   all'apertura successiva l'app mostra "È pronta una nuova versione". */
const VERSION = '1.0.0';
const PREFIX = 'goal-2027-';
const CACHE = PREFIX + VERSION;
const ASSETS = ['./', 'style.css', 'core.js', 'app.js', 'manifest.webmanifest', 'icons/apple-touch-icon.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/favicon.svg'];
/* Safari rifiuta, per le pagine, risposte arrivate dopo un redirect: si salvano "pulite" */
const clean = async (r) => (r.redirected ? new Response(await r.blob(), { status: r.status, headers: r.headers }) : r);
self.addEventListener('install', (e) => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  await Promise.all(ASSETS.map(async (u) => { const r = await fetch(new Request(u, { cache: 'reload' })); if (!r.ok) throw new Error(u); await c.put(u, await clean(r)); }));
})()));
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith(PREFIX) && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('message', (e) => { if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true });
    return hit || fetch(e.request);
  })());
});
