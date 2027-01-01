const VERSION='yiyi-home-moon-20270101-10';
const FILES=['./','./index.html','./classic.html','./manifest.webmanifest','./icon-192.png','./icon-512.png',...['moonroom','sofa','beach','cuddles','items','suits','study','evening','keys','wash','breakfast','morning','bedtime','arch','bake','pair','petArt','petals','room','single','spring','walks','yard'].map(n=>'./lantern/'+n+'.webp'),...['actor-brother-v2','actor-yiyi-v2','actor-brother','actor-yiyi'].map(n=>'./assets/'+n+'.png')];
const paths=new Set(FILES.map(k=>new URL(k,self.registration.scope).pathname));
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(VERSION);
 await cache.addAll(FILES.map(url=>new Request(new URL(url,self.registration.scope),{cache:'reload'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('yiyi-home-')&&key!==VERSION)await caches.delete(key);
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 const req=e.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==self.location.origin||!paths.has(u.pathname))return;
 e.respondWith((async()=>{
 const cache=await caches.open(VERSION);
 const cached=await cache.match(req,{ignoreSearch:true});
 if(cached&&req.mode!=='navigate')return cached;
 try{
  const res=await fetch(req,{cache:'no-cache'});
  if(!res.ok)return cached||res;
  if(!u.search)await cache.put(req,res.clone()).catch(()=>{});
  return res
 }catch{return cached||Response.error()}
 })())
});
