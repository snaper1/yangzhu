const key='yangzhu-v1'
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(['./','./chef.svg','./manifest.webmanifest','./192.png','./512.png']))))
self.addEventListener('fetch',e=>{
 const r=e.request
 if(r.method!=='GET'||!r.url.startsWith(self.registration.scope)||r.url.endsWith('api.json'))return
 e.respondWith(fetch(r).then(async res=>{
 if(res.ok){const cache=await caches.open(key);await cache.put(r,res.clone())}
 return res
 }).catch(()=>caches.match(r)))
})
