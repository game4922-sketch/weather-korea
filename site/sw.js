const key='gdps-originals-v5'
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k!==key)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const req=e.request,u=new URL(req.url)
 if(u.origin!==location.origin||req.method!=='GET')return
 e.respondWith((async()=>{
 const store=await caches.open(key)
 const isNav=req.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('/index.html')
 const cacheKey=isNav?u.origin+u.pathname:req
 const immutable=/\/points-\d{10}\//.test(u.pathname)||/\/\d{10}-(east|wt)\d+\.png$/.test(u.pathname)||/\/places\.json$/.test(u.pathname)
 if(immutable){
  const hit=await store.match(cacheKey)
  if(hit)return hit
 }
 try{
  const fresh=isNav||/\.(html|js|json)$/.test(u.pathname)||/-(Gyeryong|Korea)-/.test(u.pathname)
  const res=await fetch(fresh?req.url:req,fresh?{cache:'no-cache',credentials:'same-origin'}:undefined)
  if(res.ok){try{
   await store.put(cacheKey,res.clone())
   if(u.pathname.endsWith('images.json')){
    const valid=new Set((await res.clone().json()).map(row=>row.file))
    for(const k of await store.keys()){const f=k.url.split('/').pop();if(/^\d{10}-.+\.png$/.test(f)&&!valid.has(f))await store.delete(k)}
   }else if(u.pathname.endsWith('point-runs.json')){
    const runs=new Set(await res.clone().json())
    for(const k of await store.keys()){const m=k.url.match(/\/points-(\d{10})\//);if(m&&!runs.has(m[1]))await store.delete(k)}
   }
  }catch{}}
  return res
 }catch{
  return (await store.match(cacheKey))||(await fetch(req).catch(()=>Response.error()))
 }
 })())
})
