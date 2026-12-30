const root=self.registration.scope,prefix='cookbook:'+root+':',cacheName=prefix+'FB183CE539FAC8F7'
const files=['index.html','manifest.webmanifest','icon192.png','icon512.png']
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 await cache.addAll(files.map(name=>new Request(new URL(name,root),{cache:'reload'})))
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return
 const url=new URL(event.request.url)
 const path=url.origin+url.pathname
 const file=path===root?'index.html':files.find(f=>root+f===path)
 if(!file)return
 event.respondWith((async()=>{
  const cache=await caches.open(cacheName)
  const hit=await cache.match(root+file)
  return hit||fetch(event.request)
 })())
})
