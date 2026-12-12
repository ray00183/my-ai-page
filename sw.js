const prefix='snow:'+self.registration.scope,version=prefix+'-5.0.1';
const files=['offline.html','manifest.webmanifest','icon.png','small.png'].map(f=>new URL(f,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(files)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix+'-5.')&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(files.includes(u.href))e.respondWith(caches.match(e.request).then(v=>v||fetch(e.request)));
 else if(e.request.mode==='navigate'&&[self.registration.scope,new URL('index.html',self.registration.scope).href].includes(u.origin+u.pathname))e.respondWith(fetch(e.request).catch(()=>caches.match(files[0])))
})
