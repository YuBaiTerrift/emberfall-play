'use strict'
const build="c80d02b9d06c5319",files=["./","packs/textures.bin","packs/ogg.bin","packs/aac.bin","audio/score/cities.m4a","audio/score/cities.ogg","audio/score/dark.m4a","audio/score/dark.ogg","audio/score/front.m4a","audio/score/front.ogg","audio/score/lost.m4a","audio/score/lost.ogg","audio/score/theme.m4a","audio/score/theme.ogg","audio/score/won.m4a","audio/score/won.ogg","scenarios/boss.bin","scenarios/boss.webp","scenarios/column.bin","scenarios/column.webp","scenarios/horde.bin","scenarios/horde.webp","scenarios/missiles.bin","scenarios/missiles.webp","scenarios/pulse.bin","scenarios/pulse.webp","scenarios/rain.bin","scenarios/rain.webp","scenarios/siege.bin","scenarios/siege.webp","scenarios/spear.bin","scenarios/spear.webp","scenarios/wall.bin","scenarios/wall.webp","mesh/compact.bin","mesh/phase1.bin","mesh/phase2.bin","mesh/phase3.bin","mesh/phase4.bin","mesh/phase5.bin","mesh/phase6.bin","battle.js","simulation.js","places.js","room-wire.js","video/oath-mobile.mp4","video/oath.webm","video/oath-poster.webp","fonts/torch.woff2","fonts/metal.woff2","fonts/night.woff2","fonts/coal.woff2","art/roster-88.webp","europe.bin","legacy.bin","atlas.bin","places.bin","pbr/horizon512.bin","favicon.svg","locale-zh-TW.bin","locale-en.bin","locale-ko.bin","locale-ja.bin","art/citadel50.webp","play.css","notice.js","share.png","badge192.png","badge512.png","game.webmanifest","credits.html","content.json"]
const prefix='ember-play-',key=prefix+build
const resources=new Set(files.map(x=>new URL(x,self.registration.scope).pathname))
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 await self.clients.claim()
 // Only trim this game's previous caches after a new document is available.
 const c=await caches.open(key)
 try{
   const doc=await fetch(self.registration.scope,{cache:'no-cache'})
   if(!doc.ok)return
   await c.put(self.registration.scope,doc)
   const old=(await caches.keys()).filter(x=>x.startsWith(prefix)&&x!==key)
   for(const n of old.slice(0,-1))await caches.delete(n)
 }catch{}
})()))
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url)
 if(req.method!=='GET'||url.origin!==self.location.origin||!resources.has(url.pathname)||url.search)return
 event.respondWith((async()=>{
  let c,item
  try{c=await caches.open(key);item=await c.match(req.url)}catch{}
  if(item){
   const range=req.headers.get('range')
   if(range){
     const pattern=/^bytes=(\d+)-(\d*)$/.exec(range)
     if(!pattern)return fetch(req)
     const blob=await item.blob(),start=Number(pattern[1]),end=Math.min(blob.size-1,pattern[2]?Number(pattern[2]):blob.size-1)
     if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+blob.size}})
     return new Response(blob.slice(start,end+1,blob.type),{status:206,headers:{'Content-Range':'bytes '+start+'-'+end+'/'+blob.size,'Content-Length':String(end-start+1),'Content-Type':blob.type,'Accept-Ranges':'bytes'}})
   }
   return item
  }
  const fresh=await fetch(req)
  if(c&&fresh.status===200&&!req.headers.has('range')){
   const copy=fresh.clone()
   try{await c.put(req.url,copy)}catch{}
  }
  return fresh
 })())
})
