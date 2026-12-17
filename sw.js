// Versioned app-shell cache; data and navigations use network first.
const CACHE = 'jbg-v3-20261217180000';
const SHELL = ['index.html','manifest.json','icon-192.png','assets/styles.css','assets/storefront.css','assets/data-quality.js','assets/pc-engine.js','assets/catalog.js','assets/guide-services.js','assets/pc-ui.js','assets/category-ui.js','assets/app.js'];
self.addEventListener('install', event => event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(SHELL);
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async()=>{
  for(const key of await caches.keys()) if(key.startsWith('jbg-') && key!==CACHE) await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('fetch', event=>{
  const request=event.request, u=new URL(request.url), scope=new URL(self.registration.scope);
  if(request.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname)||u.pathname.endsWith('/version.json'))return;
  const rel=u.pathname.slice(scope.pathname.length);
  const isData=/^data\/(ebay|ibay|history|reports)\.json$/.test(rel);
  const navigation=request.mode==='navigate';
  if(!navigation&&!isData&&!SHELL.includes(rel))return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const key=new URL(navigation?'index.html':rel,scope).href;
    // Use an installed shell snapshot for assets, never mix release files.
    if(!navigation&&!isData){const copy=await cache.match(key);if(copy)return copy;}
    if(navigation){const copy=await cache.match(key);if(copy)return copy;}
    try{
      const res=await fetch(request);
      if(res.ok && (!isData || (res.headers.get('Content-Type')||'').includes('json'))) await cache.put(key,res.clone());
      if(res.ok)return res;
      if(!isData)return res;
    }catch{}
    const copy=await cache.match(key);if(copy)return copy;
    return isData ? new Response(JSON.stringify({error:'offline',items:null}),{status:503,headers:{'Content-Type':'application/json'}}):new Response('Offline: resource not cached',{status:503});
  })());
});
