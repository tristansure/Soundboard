// Immer zuerst die neueste Version aus dem Netz, nur offline aus dem Speicher
const C='soundboard-1';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const nav=e.request.mode==='navigate';
 e.respondWith(fetch(nav?u.href:e.request,{cache:'no-cache'}).then(r=>{if(r.ok&&!u.search){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(nav?'./':e.request,k)))}return r}).catch(async()=>(await caches.match(nav?'./':e.request))||Response.error()))});
