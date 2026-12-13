const CACHE='classic-chess-__VERSION__';
const SHELL=__SHELL__,ENGINE=__ENGINE__;
const scope=self.registration.scope;
const absolute=p=>new URL(p,scope).href;
const allowed=new Set([...SHELL,...ENGINE].map(absolute));
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(SHELL.map(url=>new Request(absolute(url),{cache:'reload'})))} )()));
self.addEventListener('message',e=>{if(e.data==='ACTIVATE')self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil((async()=>{await self.clients.claim();for(const k of await caches.keys())if(k.startsWith('classic-chess-')&&k!==CACHE)await caches.delete(k)})()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;const url=new URL(e.request.url);
if(e.request.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(CACHE);if(url.searchParams.has('_refresh')){try{const r=await fetch(e.request,{cache:'reload'});if(r.ok)return r}catch{}}return (await c.match(absolute('./index.html')))||fetch(e.request)})());return}
if(!allowed.has(url.href))return;e.respondWith((async()=>{const c=await caches.open(CACHE);const cached=await c.match(e.request);if(cached)return cached;const r=await fetch(e.request,{cache:'reload'});if(r.ok)await c.put(e.request,r.clone());return r})())});
