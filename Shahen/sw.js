/* CashTop Energy 2.6 — offline application shell. Never cache Google credentials,
   Drive responses, or financial records. They remain in the account's local DB. */
const BUILD='2.6.0';
const SCOPE=new URL(self.registration.scope);
const PREFIX='cashtop-energy-shell:'+SCOPE.href+':';
const CACHE=PREFIX+BUILD;
const ROOT=SCOPE.href;
const INDEX=new URL('index.html',SCOPE).href;
const ASSETS=['index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png'].map(p=>new URL(p,SCOPE).href);
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
   const cache=await caches.open(CACHE);
   // Verify a full matching build before taking control. Failed updates leave the previous cache intact.
   const html=await fetch(INDEX,{cache:'reload',credentials:'same-origin'});
   if(!html.ok||!(await html.clone().text()).includes('name="cashtop-build" content="'+BUILD+'"'))throw Error('Incomplete CashTop deployment');
   await cache.put(INDEX,html);
   await cache.addAll(ASSETS.slice(1).map(url=>new Request(url,{cache:'reload',credentials:'same-origin'})));
   await self.skipWaiting();
 })());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{for(const name of await caches.keys())if(name.startsWith(PREFIX)&&name!==CACHE)await caches.delete(name);await self.clients.claim();})());
});
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET')return;
 const url=new URL(req.url);
 const isShell=url.origin===SCOPE.origin&&(url.pathname===SCOPE.pathname||url.pathname===new URL(INDEX).pathname);
 if(req.mode==='navigate'&&isShell){event.respondWith((async()=>{
   const cache=await caches.open(CACHE);const local=await cache.match(INDEX);if(local)return local;
   return fetch(req);
 })());return;}
 // Fonts are optional: keep the interface usable even if Google Fonts was never loaded.
 const isFont=(url.origin==='https://fonts.googleapis.com'||url.origin==='https://fonts.gstatic.com')&&['style','font'].includes(req.destination);
 if(!ASSETS.includes(url.href)&&!isFont)return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE);const cached=await cache.match(req);if(cached)return cached;const response=await fetch(req);if(response.ok||response.type==='opaque')await cache.put(req,response.clone());return response;})());
});
