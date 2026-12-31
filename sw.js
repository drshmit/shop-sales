// Opens the app at once from the copy on the phone (also with no internet) and looks for a newer version in the background.
// A newer version is saved, and the open page is told about it ("new-version", see the end of index.html). Photos stay on the phone.
const CACHE = 'shop-sales-v2', PAGE = './index.html';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll([PAGE, './manifest.json', './icon-192.png'].map(u => new Request(u, { cache: 'reload' })))));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
async function freshPage(old) {           // download the page; old = the copy that is on screen (or null)
  const res = await fetch(new Request(PAGE, { cache: 'no-cache' }));
  if (!res.ok) return res;
  const txt = await res.clone().text(), before = old ? await old.text() : null;
  if (!txt.includes('</html>')) return res;                 // cut off on the way, or a login page of the wifi: keep the good copy
  if (txt !== before) {
    await (await caches.open(CACHE)).put(PAGE, res.clone());
    if (before !== null) (await self.clients.matchAll({ type: 'window' })).forEach(c => c.postMessage({ type: 'new-version' }));
  }
  return res;
}
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;          // never touch the Google calls
  if (req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('.html')) {
    const hit = caches.open(CACHE).then(c => c.match(PAGE));
    e.respondWith(hit.then(r => r ? r.clone() : freshPage(null)));
    e.waitUntil(hit.then(r => r ? new Promise(ok => setTimeout(ok, 1500)).then(() => freshPage(r)) : null).catch(() => {}));      // after a moment, so the shop's data comes first
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
