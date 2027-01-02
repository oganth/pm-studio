const root=new URL(self.registration.scope),C='pmstudio-v4.2::'+root.pathname,MARK='content="studio-v4.2"',page=new URL('index.html',root).href;
const entries=new Set(['','index.html','course.html','launch.html','studio.html','learn42.html']);
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',e=>{if(e.data==='PM_STUDIO_42'&&e.ports[0])e.ports[0].postMessage(C);if(e.data==='PM_STUDIO_REPAIR_VERSION'&&e.ports[0])e.ports[0].postMessage('update-available');if(e.data==='PM_STUDIO_VERSION'&&e.ports[0])e.ports[0].postMessage('update-available')});
async function verified(r){return !!r&&r.ok&&(await r.clone().text()).includes(MARK)}
async function fallback(req){try{const c=await caches.open(C),r=await c.match(page);if(await verified(r))return r}catch{}try{const old=await caches.match(req,{ignoreSearch:true})||await caches.match(page);if(old&&old.ok&&(await old.clone().text()).includes('pm-studio-release'))return old}catch{}return new Response('<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><title>PM Studio</title><style>body{font:18px system-ui;max-width:500px;padding:28px;margin:auto;background:#202b50;color:#fbfaf6}button{font:inherit;padding:13px;border-radius:12px}</style><h1>PM Studio is not available offline yet</h1><p>Reconnect and reopen. Your stored progress has not been cleared.</p><button onclick="location.reload()">Retry</button>',{headers:{'Content-Type':'text/html; charset=utf-8'}})}
async function navigation(req,event){
 // Prefer updated network content, but bounded fallbacks keep launches responsive.
 try{const a=new AbortController(),timer=setTimeout(()=>a.abort(),4500);let response,ok;try{response=await fetch(req,{cache:'no-cache',signal:a.signal});ok=await verified(response)}finally{clearTimeout(timer)}
 if(ok){const copy=response.clone();const task=(async()=>{try{const c=await caches.open(C);await c.put(page,copy)}catch{}})();try{event.waitUntil(task)}catch{}return response}
 }catch{}
 return fallback(req)
}
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==root.origin||!u.pathname.startsWith(root.pathname))return;
 const relative=u.pathname.slice(root.pathname.length);
 if(e.request.mode==='navigate'&&entries.has(relative))e.respondWith(navigation(e.request,e));
});
