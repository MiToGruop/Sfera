// MI.TO PWA: pagina sempre aggiornata dalla rete quando c'è connessione, copia offline come riserva
const C='mito-v10',F=['./','index.html','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mito-')&&x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(r.mode==='navigate'||u.pathname.endsWith('/index.html')||u.pathname.endsWith('/mito/')){e.respondWith(fetch(r).then(n=>{const cp=n.clone();caches.open(C).then(c=>c.put(r,cp));return n}).catch(()=>caches.match(r).then(x=>x||caches.match('index.html'))));return}
 e.respondWith(caches.match(r).then(h=>h||fetch(r).then(n=>{if(n.ok&&(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com/.test(r.url))){const cp=n.clone();caches.open(C).then(c=>c.put(r,cp))}return n})))});
