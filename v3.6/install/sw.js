const C='pmstudio-install-v3.6',MARK='content="install-v3.6"';
const root=new URL(self.registration.scope);
const url=(name)=>new URL(name,root).href;
const shell=url('index.html'),course=url('course.html'),manifest=url('manifest.webmanifest');
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(C);
 const r=await fetch(shell,{cache:'reload'});
 if(!r.ok||!(await r.clone().text()).includes('content="install-shell-v3.6"'))throw Error('Wrong install page');
 await c.put(shell,r);
 // Manifest and icons are optional to service-worker activation; they are independently served by the web server.
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',e=>{if(e.data==='PM_STUDIO_VERSION'&&e.ports[0])e.ports[0].postMessage(C)});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==root.origin||!u.pathname.startsWith(root.pathname))return;
 if(u.pathname===root.pathname||u.pathname===new URL(shell).pathname){e.respondWith((async()=>{const c=await caches.open(C);return await c.match(shell)||fetch(shell)})());return;}
 if(u.pathname===new URL(course).pathname){
  e.respondWith((async()=>{const c=await caches.open(C);const cached=await c.match(course);if(cached)return cached;
   const r=await fetch(course,{cache:'reload'});if(!r.ok||!(await r.clone().text()).includes(MARK))return new Response('PM Studio v3.6 course is not available yet. Return to the install page and try again while online.',{status:503,headers:{'Content-Type':'text/plain'}});
   await c.put(course,r.clone());return r;
  })());return;
 }
 if([manifest,url('icon-192.png'),url('icon-512.png')].includes(u.href))e.respondWith((async()=>{const c=await caches.open(C);const cached=await c.match(u.href);if(cached)return cached;const r=await fetch(e.request);if(r.ok)await c.put(u.href,r.clone());return r})());
});
