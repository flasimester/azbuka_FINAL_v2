const V='azbuka-v44';
const FILES=['fonts/manrope-latin-wght-normal.woff2','fonts/manrope-cyrillic-wght-normal.woff2','fonts/pt-serif-latin-400-normal.woff2','fonts/pt-serif-cyrillic-400-normal.woff2','./','index.html','manifest.webmanifest','icons/v43-icon-192.png','icons/v43-icon-512.png','icons/v43-icon-512-maskable.png','icons/v43-apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('azbuka-v')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Pages: network first, so updates show up immediately (cache is only the offline fallback).
// Everything else (fonts, icons): cache first, refreshed in the background.
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const store=res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res};
  if(r.mode==='navigate'||r.destination==='document'){
    e.respondWith(fetch(r).then(store).catch(()=>caches.match(r).then(h=>h||caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(store)));
});
