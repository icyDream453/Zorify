const CACHE='workout-split-v3';
const FILES=['./','./index.html','./manifest.json','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png','./icons/apple-touch-icon.png','./wallpapers/beach.jpg','./wallpapers/kaizen.jpg','./wallpapers/moon.jpg','./wallpapers/drive.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Network-first for pages (so updates arrive), cache-first for static assets.
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(n=>{const c=n.clone();caches.open(CACHE).then(x=>x.put('./index.html',c));return n}).catch(()=>caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(r).then(c=>c||fetch(r).then(n=>{const c2=n.clone();caches.open(CACHE).then(x=>x.put(r,c2));return n})));
});
