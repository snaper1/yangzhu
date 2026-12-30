const files = ['./','./chef.svg','./manifest.webmanifest','./192.png','./512.png',"./assets/index-DQZuDntZ.css","./assets/index-HV4xI9xk.js"]
const key='yangzhu-'+files.slice(5).join('-')
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files))))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('yangzhu-')&&k!==key).map(k=>caches.delete(k))))))
self.addEventListener('fetch',e=>{
 const r=e.request
 if(r.method!=='GET'||!r.url.startsWith(self.registration.scope)||r.url.endsWith('api.json'))return
 e.respondWith(fetch(r).catch(()=>caches.match(r.mode==='navigate'?'./':r)))
})
