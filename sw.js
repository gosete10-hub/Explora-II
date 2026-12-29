// Versión y lista de archivos generadas automáticamente: regenerar al publicar cambios
// Páginas (HTML): primero la red (máx. 4 s) y, sin conexión, la copia guardada. Resto: caché primero.
const C='crucero-78ae2905';
const FILES=["./", "agadir/", "agadir/index.html", "apple-touch-icon.png", "arrecife/", "arrecife/index.html", "explora-ii.jpg", "funchal-1/", "funchal-1/index.html", "funchal-2/", "funchal-2/index.html", "gomera/", "gomera/index.html", "icon-192.png", "icon-512.png", "index.html", "lapalma/", "lapalma/index.html", "manifest.webmanifest", "marrakech/", "marrakech/index.html", "tanger/", "tanger/index.html"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
function isPage(r){const u=new URL(r.url);return r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('.html')}
function fromCache(r){return caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('./'))}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
if(isPage(r)){e.respondWith(new Promise(res=>{let done=false;const t=setTimeout(()=>{if(!done){done=true;fromCache(r).then(x=>res(x||fetch(r)))}},4000);
fetch(r.url,{cache:'no-store'}).then(n=>{if(n.ok){const cp=n.clone();caches.open(C).then(c=>c.put(r.url.split('?')[0],cp))}if(!done){done=true;clearTimeout(t);res(n)}}).catch(()=>{if(!done){done=true;clearTimeout(t);fromCache(r).then(res)}})}));return}
e.respondWith(caches.match(r,{ignoreSearch:true}).then(x=>x||fetch(r).catch(()=>caches.match('./'))))});
