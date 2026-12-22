const C="adssm-web";
self.addEventListener("install",e=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("message",e=>{ if(e.data&&e.data.limpia) caches.open(C).then(c=>c.keys().then(ks=>ks.forEach(k=>{ const v=new URL(k.url).searchParams.get("v"); if(v&&v!==e.data.limpia) c.delete(k); }))); });
self.addEventListener("fetch",e=>{ const r=e.request, u=new URL(r.url); if(r.method!=="GET"||u.origin!==location.origin) return;
  if(u.searchParams.get("v")){ e.respondWith(caches.open(C).then(c=>c.match(r).then(x=>x||fetch(r).then(res=>{ if(res.ok) c.put(r,res.clone()); return res; })))); return; }
  e.respondWith(fetch(r,{cache:"no-cache"}).then(res=>{ if(res.ok){ const cp=res.clone(); caches.open(C).then(c=>c.put(r,cp)); } return res; }).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||Response.error())));
});