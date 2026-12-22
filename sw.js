'use strict'
// A previously completed offline installation remains in use until a full,
// consistent replacement is ready. Existing local saves use IndexedDB.
const build="ffb7f494e7ce67ab",files=["./","packs/textures.bin","packs/ogg.bin","packs/aac.bin","audio/score/cities.m4a","audio/score/cities.ogg","audio/score/dark.m4a","audio/score/dark.ogg","audio/score/front.m4a","audio/score/front.ogg","audio/score/lost.m4a","audio/score/lost.ogg","audio/score/theme.m4a","audio/score/theme.ogg","audio/score/won.m4a","audio/score/won.ogg","scenarios/boss.bin","scenarios/boss.webp","scenarios/column.bin","scenarios/column.webp","scenarios/horde.bin","scenarios/horde.webp","scenarios/missiles.bin","scenarios/missiles.webp","scenarios/pulse.bin","scenarios/pulse.webp","scenarios/rain.bin","scenarios/rain.webp","scenarios/siege.bin","scenarios/siege.webp","scenarios/spear.bin","scenarios/spear.webp","scenarios/wall.bin","scenarios/wall.webp","mesh/compact.bin","mesh/phase1.bin","mesh/phase2.bin","mesh/phase3.bin","mesh/phase4.bin","mesh/phase5.bin","mesh/phase6.bin","battle.js","simulation.js","places.js","room-wire.js","video/oath-mobile.mp4","video/oath.webm","video/oath-poster.webp","fonts/torch.woff2","fonts/metal.woff2","fonts/night.woff2","fonts/coal.woff2","art/roster-88.webp","europe.bin","legacy.bin","atlas.bin","places.bin","pbr/horizon512.bin","favicon.svg","locale-zh-TW.bin","locale-en.bin","locale-ko.bin","locale-ja.bin","art/citadel50.webp","play.css","notice.js","share.png","badge192.png","badge512.png","game.webmanifest","credits.html","content.json"],hashes={"packs/textures.bin":"e4536de7f54334ea25e192285e5374d29043c027ee5fe991ef23be4a4acb80c2","packs/ogg.bin":"9ce2ddafef969b6d5c5696b55665f9914391ccbf891d78a7980695782712302c","packs/aac.bin":"9f0ab121ca7353c0cba586b4c7522ec1075b11c33623958787e291c5b16104ae","audio/score/cities.m4a":"b8f2202a6b94335ab6234e3ac3b2b43c0b97d8efbb0815c4760a546248a40793","audio/score/cities.ogg":"29917bc091912f23c5119124e4cbb511f449f62cf9fc4a4a2c02c04e24c77bb0","audio/score/dark.m4a":"ad86fab036c3dee260a9999239ae4ab049794cd4e68a9899a7c47bfe2e241305","audio/score/dark.ogg":"e2d318c518602a16f9e71712c3b62ebc927b860f5b408895c926fd4465a56d49","audio/score/front.m4a":"ce6a2e09b48663f36f0690447ff18b24c74024be017b3b28655bc663efe0deb4","audio/score/front.ogg":"271dbc5ee8d5ed98a4ba98a443799da85e9e399c94912d6a810f59af0c3fa5f8","audio/score/lost.m4a":"7f89b6fec0747273616eb8207dacb46d61ebbddfe158d1f6ecc01729f83fd452","audio/score/lost.ogg":"f75dc003700591f8681e706562d178cda94e3d6db5201316181d754552cec568","audio/score/theme.m4a":"6bde61fa117b826f087b542e59ec5597dd55255b1ff26147f94f02a465157aef","audio/score/theme.ogg":"5b10c36c8fbb86ae1c8310acaaaef7d0048919f133b309ccd4e36b8d7e19f855","audio/score/won.m4a":"c9d9e181a4fc35e100c6d49cd7fa12d4f87bb011c7ab1972811585187c8c1f3d","audio/score/won.ogg":"7a931901bebe9092fb248073ac76a658d99aaa451d5a2330d4e6d9244d9ebf44","scenarios/boss.bin":"359c08fecd0bca7982c0095defe01538da91428d25ee5b8a44c4d85ed004d25a","scenarios/boss.webp":"ec6d74bd669a2de7a09ed8f4eeb5c2a30e950eaccfdcf985ef3c59f5891cd136","scenarios/column.bin":"b698783fc13371ceae629235ed1f916f3f9ce529a0bcada72d76b98e381893c9","scenarios/column.webp":"b0493b31d1f8ac8a6fcbfbfc64151b95ece1c29992a3578a08a7f59f1167b6b0","scenarios/horde.bin":"d6fde0027cc81bf8dd26eeb39dcf4519cb245f7407b471a1daddf688f29622e3","scenarios/horde.webp":"72403fe485309dbf2e724f8ef2b735febe31f97cd859947ec819c3dc85b14aed","scenarios/missiles.bin":"1760a0e84184c70d7bcbfcccbf705f63af8830681e9322de1a45359a385ba3c1","scenarios/missiles.webp":"5f207a8bed997a742df8bd82524c571da19cca9a02a07c844170f7a1d3271ca3","scenarios/pulse.bin":"cab24deba5bcf63dcd8cb6bc4e15c515226c74fdb0e5c53a0085ad60f02c4496","scenarios/pulse.webp":"b15f5b62e238aef64b967e595f4c12e6c3f0cda148760150ee0acf2f8410d7c2","scenarios/rain.bin":"8cb9b67621b9400a3d08e335f74d8d82b9809decb8f024c048e3bef6b1ebe5f3","scenarios/rain.webp":"04acaad5ab937fa06bb9e85ce3c843889df37feca75e5c66dc7218c158e7c5f0","scenarios/siege.bin":"9993492e87bc628145f70b908cbd72ac353d758c2da6413df1ec90766606bc93","scenarios/siege.webp":"06074a66adf5da9b3d69c09a0e2a1ce2cc5a77939bb22cd676887c900b8772bd","scenarios/spear.bin":"ac392b24cdbb37f394a034d5d60dffb152c1e4e469d620d8f62856a2e365fde3","scenarios/spear.webp":"8f0bdd6605198fd0d1cee62912231df8769ff1d919eb3b3e5ead2196fe3b9c45","scenarios/wall.bin":"fe92ff033cefe0984c3c9316b10fecba7f6c809421d68a6654cefaf34b277c47","scenarios/wall.webp":"0087d9770e73d23d625641f7fa459d5ace2348b2385919bd1b776f336e8d0095","mesh/compact.bin":"6b716646888e15a4a8afc3ca960bbb5c4c4c1f7ebe5984d252b265ab2f577236","mesh/phase1.bin":"fdae2a49a1eb2718988ea97a248725a0300828a34b93f600157ec7a2201efb62","mesh/phase2.bin":"48d633c9d34ab59ea7a59541447d807d1fe7d760cce25373764004b7ea5c8448","mesh/phase3.bin":"9a50dbab8be1fedf9c9e279e68a9a66e8e45f6f99492e29b6f7605a2e39dae3a","mesh/phase4.bin":"f7bbb1862691997e9dadfe5dd45534d3d984df808ffc492ddb113d64e63b1d2f","mesh/phase5.bin":"8af7648eee4fa175a90e6eeb7adb6ef3b7448383716e552a99edf911d58390fb","mesh/phase6.bin":"96fabafb0ea11dfec6ffa9405f7441e282b2e671ed25c091baac8759eecdee2e","battle.js":"53d9ed5756f4b6cf966789f4c9dcf2662a65424dad78302512791ef8cfc1a31c","simulation.js":"c8bb945b8722b6c75c18183497eaa8efae74b01f9e383d722c417010ae73417f","places.js":"195d74280406aa705d9cb25792c890cf35c12e342d1a70aaebbecf31ba2b4ba8","room-wire.js":"46f9a0fca24c891dceed82914b832257bfb6720730a48f1ee1f6382eb784f87a","video/oath-mobile.mp4":"ed69d3f6596fa7f7a3157bbe8d262149d1fb87da12df882e65b6ee52c72ce338","video/oath.webm":"be5e86790c0950936dcbb26608bd3422634adb7f6f194f244cf028d4a9faff55","video/oath-poster.webp":"d94066ac0c393e787e35a81df14371987123190943562f5bd8e93b2075dd3355","fonts/torch.woff2":"39493b507cc6d534eb80ce12184eff375af0c74ec2efe41c58f52ed78f61b1c3","fonts/metal.woff2":"47fbd23ed32c032869bdc28b3c01aa815175740d822c78790d4933e22b45b96d","fonts/night.woff2":"7682800b3a66a0bd70ffee118be6320bf9ff8333e510ac32cb6c8a9c2db8e1b4","fonts/coal.woff2":"b60f726b4d26878a56f460646033a5f2b3a5293a8ca4848b32d20fe8f2500411","art/roster-88.webp":"dbc7508298ff244d27fea37e78058d85d2b54adc489963aafc1e3d615a6927f5","europe.bin":"e7671aaeb846bf1d3c2f48cd23d681394a8b8dd30850def330a48523c395630d","legacy.bin":"e8983db1f615e6d0027fcb0527637cc9b08134709dc9b35fd19bc80b7599f31c","atlas.bin":"8575b51c94801c5b2649be160d19cb2af5510ac64580914afc253cc6012a4866","places.bin":"b32697660032ea01f810a2c0babb54f230002c45382037a14ba09bb33928465f","pbr/horizon512.bin":"455b296b818935d0eb23f2e27638cea3f1d898bfca108c05d4b4023f949262c5","favicon.svg":"90e8799152b0dc3c73135331178f93221cdf36c0a0914a060d7be0d54e9a769b","locale-zh-TW.bin":"16132b2e78b7f8bb2beb023db7b433cf1563ea316b14f3f40a5e9f12b210e835","locale-en.bin":"7f3a4492b23e8c82133fb34029f54cfa739fdc9bdbdc3f99aca65b4370d9252a","locale-ko.bin":"eb45368c81d20664d3c6f78fb29ac380c6883832b5d2f2220a32f12c58eb96f3","locale-ja.bin":"9cef086a7760c0f6a68bd711fbb2429dae9c98d897727c9da8c222ab952dad35","art/citadel50.webp":"1cc8c0809209b8b1bbcd6ae2222e9fc9011643fc9ba70c1ac8642be79248fa47","play.css":"cb6649a554a957f9ff39440a3b99ce5f033538088066828483419b1ab19fea9c","notice.js":"2078e8eb51a13e2d4118ad2f80d9de9ed979eef0f7f26d4cc510ec2cd405f351","./":"fd15c78ae5cc0cc1b94d00f9b53a0a0ddddc074d64ac1508cc71e7c5d3beea00","share.png":"36df76f3b752e080887a17209cb9d1cd4981f0293f2274e49127fb04b7fc53b7","badge192.png":"51a838c8c21f1a5167c9734d40873fdf43da98616dd569a1562c7de79503222a","badge512.png":"51990dad41295f6b5975a0598be3314cf0c87bd117e02bdc013e470657cae409","game.webmanifest":"c2142859562f9fe8d064628a8fcc0708409ff86c1bdbc4217342e1210bc8f318","credits.html":"397b5e06ad380a6db45440dff22d2be713ac9e02e3a07ff56e67a815432eddb2","content.json":"db75c1a984eb37959e3eb3f1c521eedd201164537592bf5a605d655ea5de62a1"}
const prefix='ember-play-', key=prefix+build
const absolute=x=>new URL(x,self.registration.scope).href
const resources=new Map(files.map(file=>[absolute(file),file]))
const sha=async response=>{
 const digest=await crypto.subtle.digest('SHA-256',await response.clone().arrayBuffer())
 return Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')
}
const valid=async(r,name)=>!!r&&r.status===200&&hashes[name]&&await sha(r)===hashes[name]
async function former(){
 for(const id of (await caches.keys()).reverse()){
  if(id===key||!/^ember-play-[a-f0-9]{16}$/.test(id))continue
  const cache=await caches.open(id)
  const response=await cache.match(absolute('content.json'))
  const info=await response?.json().catch(()=>null)
  if(!info||prefix+info.build!==id||!Array.isArray(info.assets)||!info.assets.includes('./')||!info.assets.includes('battle.js'))continue
  const present=new Set((await cache.keys()).map(r=>r.url))
  if(info.assets.every(s=>present.has(absolute(s))))return {cache,info,id}
 }
 return null
}
async function fetchVersion(name){
 const req=absolute(name)
 let r=await fetch(req,{cache:'no-store'})
 if(!await valid(r,name)){
   // CDN propagation can briefly mix two editions. A version URL asks for
   // a fresh copy; mismatches never replace an intact offline edition.
   r=await fetch(req+'?bundle='+build,{cache:'no-store'})
   if(!await valid(r,name))throw Error('Edition mismatch')
 }
 return r
}
async function upgrade(){
 const source=await former()
 const dst=await caches.open(key)
 const todo=source?files.slice():['./','battle.js','play.css','content.json']
 const copy=async()=>{
  while(todo.length){
   const file=todo.shift(),url=absolute(file)
   const ready=await dst.match(url)
   if(await valid(ready,file))continue
   const old=await source?.cache.match(url)
   if(await valid(old,file))await dst.put(url,old)
   else await dst.put(url,await fetchVersion(file))
  }
 }
 const workers=await Promise.allSettled([copy(),copy(),copy()])
 if(workers.some(g=>g.status!=='fulfilled'))throw Error('Unable to prepare a complete update')
 await self.skipWaiting()
}
self.addEventListener('install',event=>event.waitUntil(upgrade()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim()
 try{
  const older=(await caches.keys()).filter(x=>x!==key&&/^ember-play-[a-f0-9]{16}$/.test(x))
  for(const id of older.slice(0,-1))await caches.delete(id)
 }catch{}
})()))
function ranged(item,range){
 const match=/^bytes=(\d*)-(\d*)$/.exec(range)
 if(!match||!match[1]&&!match[2])return null
 return (async()=>{
  const blob=await item.blob()
  const start=match[1]?Number(match[1]):Math.max(0,blob.size-Number(match[2]))
  const end=match[1]&&match[2]?Math.min(blob.size-1,Number(match[2])):blob.size-1
  if(start>end)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+blob.size}})
  return new Response(blob.slice(start,end+1,blob.type),{status:206,headers:{'Content-Range':'bytes '+start+'-'+end+'/'+blob.size,'Content-Length':String(end-start+1),'Content-Type':blob.type,'Accept-Ranges':'bytes'}})
 })()
}
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url)
 if(req.method!=='GET'||url.origin!==self.location.origin||url.search)return
 url.hash=''
 const file=resources.get(url.href)
 if(!file)return
 event.respondWith((async()=>{
   let c,item
   try{c=await caches.open(key);item=await c.match(url.href)}catch{}
   const range=req.headers.get('range')
   if(item)return range?ranged(item,range)||fetch(req):item
   if(range)return fetch(req)
   const fresh=await fetchVersion(file)
   if(c)try{await c.put(url.href,fresh.clone())}catch{}
   return fresh
 })())
})
