const C='zaveh-v1',FILES=['./','index.html','manifest.json','map.jpg','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  const keep=r=>{if(r.ok){const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy))}return r};
  /* the page: newest first, saved copy when offline. Big files: saved copy first */
  e.respondWith(e.request.mode==='navigate'?fetch(e.request).then(keep).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html')))
    :caches.match(e.request).then(r=>r||fetch(e.request).then(keep)))});
