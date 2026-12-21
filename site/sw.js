const key='gdps-originals-v2'
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const req=e.request,u=new URL(req.url)
 if(u.origin!==location.origin||req.method!=='GET')return
 e.respondWith((async()=>{
 const store=await caches.open(key)
 try{
  const res=await fetch(req)
  if(res.ok){try{await store.put(req,res.clone())
   if(u.pathname.endsWith('images.json')){
    const valid=(await res.clone().json()).map(row=>row.file)
    for(const k of await store.keys()){const f=k.url.split('/').pop();if(/^\d{10}-.+\.png$/.test(f)&&!valid.includes(f))await store.delete(k)}
   }
  }catch{}}
  return res
 }catch{return await store.match(req)||Response.error()}
 })())
})
