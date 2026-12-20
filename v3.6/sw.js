const C='pmstudio-standalone-v3.6', MARK='content="standalone-v3.6"';
const root=new URL(self.registration.scope);
const page=new URL('index.html',root).href, manifest=new URL('manifest.webmanifest',root).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(C);
  const r=await fetch(page,{cache:'reload'});
  if(!r.ok||!(await r.clone().text()).includes(MARK))throw Error('Wrong standalone release');
  const m=await fetch(manifest,{cache:'reload'});
  if(!m.ok)throw Error('Manifest unavailable');
  await c.put(page,r);
  await c.put(manifest,m);
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',e=>{if(e.data==='PM_STUDIO_VERSION'&&e.ports[0])e.ports[0].postMessage(C)});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==root.origin||!u.pathname.startsWith(root.pathname))return;
  if(e.request.mode==='navigate'&&(u.pathname===root.pathname||u.pathname===new URL(page).pathname)){
    e.respondWith((async()=>{const c=await caches.open(C);const cached=await c.match(page);
      if(cached)return cached;
      const r=await fetch(page,{cache:'reload'});
      if(!r.ok||!(await r.clone().text()).includes(MARK))return Response.error();
      await c.put(page,r.clone());return r;
    })());return;
  }
  if(u.href===manifest)e.respondWith((async()=>{const c=await caches.open(C);return (await c.match(manifest))||fetch(e.request)})());
});
