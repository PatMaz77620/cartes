// Hors connexion : tout est gardé sur l'appareil. Avec du réseau, la page est toujours la dernière publiée
const C='cartes-v2',CORE=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','vendor/bwip.js','vendor/zxing.js','vendor/figtree.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('cartes-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||e.request.cache==='no-store')return;
  e.respondWith(caches.open(C).then(async c=>{
    const hit=await c.match(e.request,{ignoreSearch:true}),fixe=u.pathname.includes('/vendor/');
    if(hit&&fixe)return hit;
    const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
    if(!hit)return net;
    e.waitUntil(net.catch(()=>{}));
    if(e.request.mode!=='navigate')return hit;
    // réseau absent ou lent (magasin) : la copie de l'appareil au bout de 2 secondes
    return Promise.race([net.then(r=>r.ok?r:hit).catch(()=>hit),new Promise(y=>setTimeout(y,2000,hit))]);
  }));
});
