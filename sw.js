// Versioned app-shell snapshot; data uses network first.
const BUILD = '20261217183000';
const CACHE = 'jbg-v3-20261217183000-fresh';
const SHELL = ['index.html','manifest.json','assets/styles.css','assets/storefront.css','assets/data-quality.js','assets/pc-engine.js','assets/catalog.js','assets/guide-services.js','assets/pc-ui.js','assets/category-ui.js','assets/app.js'];
self.addEventListener('install', event => event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  const scope=new URL(self.registration.scope);
  // Request the actual new release, not an HTTP-cache copy of the previous shell.
  // Store under canonical URLs so normal navigation and offline use still work.
  try {
    const responses=await Promise.all(SHELL.map(async path=>{
      const canonical=new URL(path,scope);
      const fresh=new URL(canonical);
      fresh.searchParams.set('release',BUILD);
      const res=await fetch(fresh.href,{cache:'reload'});
      if(!res.ok) throw new Error('Shell resource unavailable: '+path);
      if(path==='index.html' && !(await res.clone().text()).includes('Build '+BUILD)) {
        throw new Error('Deployment has not reached this edge yet');
      }
      return [canonical.href,res];
    }));
    await Promise.all(responses.map(([key,res])=>cache.put(key,res)));
    await self.skipWaiting();
  } catch(error) {
    await caches.delete(CACHE);
    throw error;
  }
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
