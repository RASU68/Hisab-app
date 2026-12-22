self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
e.respondWith(fetch(r).then(n=>{const c=n.clone();caches.open('hisab').then(x=>x.put(r,c));return n}).catch(()=>caches.match(r)))});
