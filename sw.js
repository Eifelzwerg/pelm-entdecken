'use strict';
// Scoped to this GitHub Pages project. Never removes other projects' caches.
const PREFIX='pelm-entdecken-';
const CACHE=PREFIX+'v1.3.0';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-180.png','./calendar.js','./calendar.css','./eifel-anker-mark.svg','./eifel-anker-logo.svg'];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>clients.claim()));
});
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET'||new URL(event.request.url).origin!==self.location.origin)return;
  const scope=new URL(self.registration.scope);
  const target=new URL(event.request.url);
  if(!target.pathname.startsWith(scope.pathname))return;
  // Events are updated independently of the app shell; use the last downloaded data offline.
  if(target.pathname===new URL('./events.json',self.registration.scope).pathname){
    const key=new URL('./events.json',self.registration.scope).href;
    event.respondWith(fetch(event.request,{cache:'no-store'}).then(response=>{
      if(!response.ok)throw Error('Kalender nicht erreichbar');
      const copy=response.clone();
      event.waitUntil(caches.open(CACHE).then(c=>c.put(key,copy)));
      return response;
    }).catch(async()=>{
      const saved=await caches.match(key);
      if(!saved)return Response.error();
      const headers=new Headers(saved.headers);headers.set('X-Pelm-Offline','1');
      return new Response(await saved.arrayBuffer(),{status:200,headers});
    }));
    return;
  }
  // Network-first navigation lets updated versions load when a connection is available.
  if(event.request.mode==='navigate'){
    event.respondWith(fetch(event.request).then(response=>{
      if(response.ok){let copy=response.clone();event.waitUntil(caches.open(CACHE).then(c=>c.put(event.request,copy)))}
      return response;
    }).catch(async()=>await caches.match(event.request)||await caches.match('./index.html')||Response.error()));
    return;
  }
  event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{
    if(response.ok&&FILES.some(file=>new URL(file,self.registration.scope).href===target.href)){
      const copy=response.clone();
      event.waitUntil(caches.open(CACHE).then(c=>c.put(event.request,copy)));
    }
    return response;
  })));
});
