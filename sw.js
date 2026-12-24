'use strict';
const CACHE='offbeat-trails-friends-v5';
const CORE=['./','./index.html','./manifest.json','./icon.svg','./ride-road.webp','./ride-mist.webp','./ride-hero.webp','./chandani-chowk-user-photo.jpg','./mulshi-personal-collage.jpg'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET') return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin) return;
  event.respondWith(caches.match(request).then(cached=>{
    if(cached) return cached;
    return fetch(request).then(response=>{
      if(response.ok && response.type==='basic' && !response.headers.has('Set-Cookie')){
        const copy=response.clone();
        caches.open(CACHE).then(cache=>cache.put(request,copy)).catch(()=>{});
      }
      return response;
    }).catch(()=>request.mode==='navigate'?caches.match('./index.html'):Response.error());
  }));
});
