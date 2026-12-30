// Uloží aplikaci do zařízení, aby fungovala offline. Poznámek se netýká, ty jsou v databázi prohlížeče.
const C='zapisnik-4',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','paper.webp','fonts/unbounded-latin-wght-normal.woff2','fonts/unbounded-latin-ext-wght-normal.woff2','fonts/rubik-latin-wght-normal.woff2','fonts/rubik-latin-ext-wght-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('zapisnik-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  const net=fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r});
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(h=>h||net));e.waitUntil(net.catch(()=>{}));
});
