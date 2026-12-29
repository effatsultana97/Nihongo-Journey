// ফাইল বদলালে VERSION বাড়ান
const VERSION='v13', FILES=["index.html", "manifest.json", "icon-192.png", "icon-512.png", "lesson-01.json", "lesson-02.json", "lesson-03.json", "lesson-04.json", "lesson-05.json", "lesson-06.json", "lesson-07.json", "lesson-08.json", "lesson-09.json", "lesson-10.json", "lesson-11.json", "lesson-12.json", "lesson-13.json", "lesson-14.json", "lesson-15.json", "lesson-16.json", "lesson-17.json", "lesson-18.json", "lesson-19.json", "lesson-20.json", "lesson-21.json", "lesson-22.json", "lesson-23.json", "lesson-24.json", "lesson-25.json"];
self.addEventListener('install',e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(['./',...FILES])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(VERSION).then(x=>x.put(e.request,c))}return r})));});
