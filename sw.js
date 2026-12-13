const C='arbeitszeit-v14';
const FILES=['./','index.html','manifest.json','xlsx.min.js','jspdf.umd.min.js','jspdf.plugin.autotable.min.js','icon-192.png','icon-512.png','logo.png','fonts/schibsted-grotesk-latin-400-normal.woff2','fonts/schibsted-grotesk-latin-ext-400-normal.woff2','fonts/schibsted-grotesk-latin-600-normal.woff2','fonts/schibsted-grotesk-latin-ext-600-normal.woff2','fonts/schibsted-grotesk-latin-800-normal.woff2','fonts/schibsted-grotesk-latin-ext-800-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);
 if(u.origin===location.origin&&u.pathname.endsWith('version.json'))return;
 const net=u.origin===location.origin?fetch(e.request.url,{cache:'no-cache',credentials:'same-origin'}):fetch(e.request);
 e.respondWith(net.then(r=>{if(r.ok&&u.origin===location.origin){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
