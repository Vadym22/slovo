const APP="slovo";
const VERSION="3"; // збільшувати при КОЖНІЙ зміні будь-якого файлу
const C=APP+"::"+VERSION;
const FILES=["./","index.html","words.json","manifest.webmanifest","icon-192.png","icon-512.png"];
const URLS=FILES.map(f=>new URL(f,self.registration.scope).href);
self.addEventListener("install",e=>{e.waitUntil(caches.open(C)
  .then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"}))))
  .then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys()
  .then(k=>Promise.all(k.filter(x=>x.startsWith(APP+"::")&&x!==C).map(x=>caches.delete(x))))
  .then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;
  if(r.method!=="GET"||!r.url.startsWith(self.registration.scope))return;
  e.respondWith(caches.open(C).then(async c=>{
    const hit=await c.match(r,{ignoreSearch:true});
    if(hit)return hit;
    try{
      const res=await fetch(r);
      if(res.ok&&URLS.includes(r.url.split("?")[0]))c.put(r,res.clone());
      return res;
    }catch(err){
      if(r.mode==="navigate"){const i=await c.match("index.html");if(i)return i}
      throw err;
    }
  }));
});
