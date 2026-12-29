// Cache the public app shell only. Never cache auth, API or map responses.
const root=new URL('./',self.location.href),key='travel-shell-34-'+root.pathname;
const entry=new URL('index.html',root).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const res=await fetch(entry,{cache:'reload'});
 if(!res.ok||!(await res.clone().text()).includes('id="offlineOpen"'))throw Error('Invalid shell');
 await (await caches.open(key)).put(entry,res);await self.skipWaiting()
})()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const r=event.request,u=new URL(r.url);
 if(r.method!=='GET'||r.mode!=='navigate'||u.origin!==root.origin||![root.pathname,root.pathname+'index.html'].includes(u.pathname))return;
 event.respondWith((async()=>{
 const cache=await caches.open(key);
 try{const res=await fetch(r);if(!res.ok)return (await cache.match(entry))||res;
 if((await res.clone().text()).includes('id="offlineOpen"'))await cache.put(entry,res.clone());return res}
 catch(e){return (await cache.match(entry))||Response.error()}
 })())
});
