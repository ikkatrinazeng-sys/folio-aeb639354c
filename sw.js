const home=self.registration.scope
const prefix='folio:'+home+':',version=prefix+'00b5001c4867'
self.addEventListener('install',ev=>ev.waitUntil((async()=>{
 const cache=await caches.open(version)
 const response=await fetch(home+'?v='+version.slice(-12),{cache:'no-store'})
 if(!response.ok)throw Error('Network unavailable')
 const data=await response.clone().arrayBuffer()
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data))).map(x=>x.toString(16).padStart(2,'0')).join('')
 if(!hash.startsWith(version.slice(-12)))throw Error('Update still publishing')
 await cache.put(home,response)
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
