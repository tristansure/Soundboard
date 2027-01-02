// Immer zuerst die neueste Version aus dem Netz, nur offline aus dem Speicher
const C='soundboard-18';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','karten-192.png','img/karten.svg','img/kopf0.svg','img/kopf1.svg','img/kopf2.svg','img/kP.svg','img/kA.svg','img/kJ.svg','img/kO.svg','img/kV.svg','img/kI.svg','img/kE.svg','img/kY.svg','img/kT.svg','img/ps.svg','img/p1.svg','img/p2.svg','img/p3.svg','img/p4.svg','img/pe.svg','img/pb.svg','img/pw.svg','img/pu.svg','img/pm.svg','img/pl.svg','img/sB.svg','img/sD.svg','img/sF.svg','img/sG.svg','img/sK.svg','img/sL.svg','img/sM.svg','img/sN.svg','img/sR.svg','img/sS.svg','img/sW.svg','img/sX.svg'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('soundboard-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const nav=e.request.mode==='navigate';
 e.respondWith(fetch(nav?u.href:e.request,{cache:'no-cache'}).then(r=>{if(r.ok&&!u.search){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(nav?'./':e.request,k)))}return r}).catch(async()=>(await caches.match(nav?'./':e.request))||Response.error()))});
