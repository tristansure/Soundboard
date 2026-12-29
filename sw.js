// Immer zuerst die neueste Version aus dem Netz, nur offline aus dem Speicher
const C='soundboard-5';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','spire.webmanifest','img/stein.webp','img/skyline.webp','img/ps.webp','img/p1.webp','img/p2.webp','img/p3.webp','img/p4.webp','img/pe.webp','img/pb.webp','img/pw.webp','img/pu.webp','img/pm.webp','img/pl.webp','img/pr.webp','img/bogen.webp','img/holz.webp','img/pergament.webp','img/rahmen.webp','img/sB.webp','img/sD.webp','img/sF.webp','img/sG.webp','img/sK.webp','img/sL.webp','img/sM.webp','img/sN.webp','img/sR.webp','img/sS.webp','img/sW.webp','img/sX.webp'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('soundboard-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const nav=e.request.mode==='navigate';
 e.respondWith(fetch(nav?u.href:e.request,{cache:'no-cache'}).then(r=>{if(r.ok&&!u.search){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(nav?'./':e.request,k)))}return r}).catch(async()=>(await caches.match(nav?'./':e.request))||Response.error()))});
