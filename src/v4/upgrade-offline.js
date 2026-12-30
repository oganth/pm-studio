// Online-first, never gates learning on service worker or cache. Same storage and scope on all original entrypoints.
const OFFMARK37='content="studio-v4.1"';
const SCOPE37=new URL('./',location.href);
const CACHE37='pmstudio-v4.1::'+SCOPE37.pathname, PAGE37=new URL('index.html',SCOPE37).href, WORKER37=new URL('sw.js',SCOPE37).href;
let offlineLabel37='Offline copy not checked · online learning works normally',offlineBusy37=false,bootSnapshot37='';
function displayOffline37(label,ready=false){offlineLabel37=label;const p=document.getElementById('offlineStatus37');if(p)p.textContent=label;if(memStorage)st.textContent=ready?'v4.1 · Offline ready':'v4.1 · On this device';else st.textContent='Progress storage unavailable · export backup'}
function bound37(p,m){let t;return Promise.race([p,new Promise((_,rej)=>{t=setTimeout(()=>rej(Error('Timed out')),m)})]).finally(()=>clearTimeout(t))}
function confirmWorker37(){const c=navigator.serviceWorker.controller;if(!c||c.scriptURL!==WORKER37||c.state!=='activated')return Promise.resolve(false);return new Promise(resolve=>{const channel=new MessageChannel(),t=setTimeout(()=>{channel.port1.close();resolve(false)},1000);channel.port1.onmessage=e=>{clearTimeout(t);channel.port1.close();resolve(e.data===CACHE37)};try{c.postMessage('PM_STUDIO_41',[channel.port2])}catch{clearTimeout(t);channel.port1.close();resolve(false)}})}
async function prepareOffline37(){if(offlineBusy37)return;offlineBusy37=true;try{
 if(!('serviceWorker'in navigator)||typeof caches==='undefined'||!bootSnapshot37)throw Error('Offline cache not supported');
 displayOffline37('Preparing an optional offline copy. Learning remains available.');
 const c=await bound37(caches.open(CACHE37),4000),prev=await bound37(c.match(PAGE37),4000);
 if(!prev||!(await bound37(prev.text(),4000)).includes(OFFMARK37))await bound37(c.put(PAGE37,new Response(bootSnapshot37,{headers:{'Content-Type':'text/html; charset=utf-8'}})),6000);
 const reg=await bound37(navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}),8000);
 if(navigator.onLine)reg.update().catch(()=>{});
 let ok=await confirmWorker37();for(let i=0;i<8&&!ok;i++){await new Promise(r=>setTimeout(r,350));ok=await confirmWorker37()}
 const saved=await bound37(c.match(PAGE37),4000);
 if(!ok||!saved||!(await bound37(saved.text(),4000)).includes(OFFMARK37))throw Error('Offline activation not yet confirmed');
 displayOffline37('Offline course verified in this browser. Test in airplane mode before relying on it.',true);
 }catch(e){displayOffline37('Offline not confirmed. You can keep learning online; retry in Progress.')}finally{offlineBusy37=false}}
try{const oldRaw=localStorage.getItem(KEY37);if(oldRaw&&!localStorage.getItem(KEY37+'-before-v4')){const parsed=JSON.parse(oldRaw);if(parsed&&parsed.lessons&&parsed.cases&&parsed.settings)localStorage.setItem(KEY37+'-before-v4',oldRaw)}const probe=KEY37+'-storage-probe';localStorage.setItem(probe,'ok');localStorage.removeItem(probe)}catch(e){memStorage=false}
try{if('serviceWorker'in navigator&&document.documentElement.cloneNode){const clean=document.documentElement.cloneNode(true);clean.querySelector('#view').replaceChildren();clean.querySelector('#status').textContent='v4.1 · On this device';bootSnapshot37='<!doctype html>\n'+clean.outerHTML}}catch(e){}
learn();
displayOffline37(offlineLabel37);
if('serviceWorker'in navigator){navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!offlineBusy37)prepareOffline37()});if(window.addEventListener)window.addEventListener('online',()=>{if(!offlineBusy37)prepareOffline37()});prepareOffline37()}
