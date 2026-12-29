/* 인터넷이 끊겨도 마지막에 본 지도가 열리도록 앱 파일만 보관한다 */
const C='ourmap-1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin&&u.hostname!=='cdn.jsdelivr.net'||/\.mp3$/.test(u.pathname))return;
 const net=(e.request.mode==='navigate'?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request)).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(k=>k.put(e.request,c)))}return r});
 const big=/\.(json|js|png|woff2|css)$/.test(u.pathname)&&!/sw\.js$/.test(u.pathname);
 e.respondWith(big?caches.match(e.request).then(h=>{if(h){net.catch(()=>{});return h}return net}):net.catch(()=>caches.match(e.request,{ignoreSearch:true}).then(h=>h||Response.error())))});
