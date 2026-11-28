const V='bgl-5e3271fd',CORE=['./','index.html','manifest.webmanifest','spines-1795886248.jpg','icons/icon-192.png','icons/icon-512.png','icons/icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!=='bgl-rules').map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
if(u.pathname.includes('/rules/')){e.respondWith(caches.open('bgl-rules').then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok)c.put(e.request,n.clone());return n}))));return}
if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(n=>{caches.open(V).then(c=>c.put('index.html',n.clone()));return n}).catch(()=>caches.match('index.html')));return}
e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok&&u.origin===location.origin)caches.open(V).then(c=>c.put(e.request,n.clone()));return n}).catch(()=>r)))});
