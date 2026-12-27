const home=self.registration.scope
const prefix='folio:'+home+':',version=prefix+'2925625b9634'
self.addEventListener('install',ev=>ev.waitUntil((async()=>{
 const cache=await caches.open(version)
 await cache.add(new Request(home,{cache:'reload'}))
 await self.skipWaiting()
})()))
self.addEventListener('activate',ev=>ev.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',ev=>{
 if(ev.request.mode!=='navigate'||ev.request.url.split('#')[0]!==home)return
 ev.respondWith((async()=>{
 const result=await (await caches.open(version)).match(home)
 return result||fetch(ev.request)
 })())
})
