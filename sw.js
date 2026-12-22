/* Verhoog het nummer als je bestanden vervangt. */
const C='training-5',FILES=["./", "manifest.webmanifest", "exercises.json", "beelden.json", "icon-180.png", "icon-192.png", "barlow-400.woff2", "barlow-500.woff2", "barlow-600.woff2", "barlow-700.woff2", "barlow-condensed-700.woff2", "barlow-condensed-800.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('training-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
  if(r.mode==='navigate')e.respondWith(fetch(r).then(a=>{if(a.ok){const k=a.clone();e.waitUntil(caches.open(C).then(c=>c.put('./',k)))}return a}).catch(()=>caches.match('./')));
  else e.respondWith(caches.match(r).then(a=>a||fetch(r)))});
