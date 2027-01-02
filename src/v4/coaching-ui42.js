// v4.2 teaching surface. No change to lesson IDs, ordering, practice indices, or state schema.
function teaching42(id){
 const a=LESSON42[id];if(!a)return '';
 const f=id.startsWith('fp')?FP34[+id.slice(2)].prompt:id.startsWith('dc')?DECOMP33[+id.slice(2)].prompt:FOUNDATIONS[id]?.drill;
 return '<article class="card lesson teaching42"><h2>Work through it, step by step</h2><h3 class="teaching-topic42">'+esc(a.title)+'</h3><p class="case-prompt">'+esc(f)+'</p><ol class="teaching-steps42">'+a.steps.map(([t,x])=>'<li><h3>'+esc(t)+'</h3><p>'+esc(x)+'</p></li>').join('')+'</ol><section class="spoken42"><h3>How I would say it in the interview</h3><p>'+esc(a.say)+'</p></section><section class="push42"><h3>Interviewer follow-up</h3><p><b>'+esc(a.push[0])+'</b></p><p>'+esc(a.push[1])+'</p></section><p class="muted">One defensible path, not a script. Where evidence is absent, the choices are hypotheses.</p></article>'
}
function caseCoaching42(i){
 const a=CASE42[i];if(!a)return ''; const c=CASES[i], mode=caseState(i).mode||'study';
 return '<details class="case-coach42" id="caseCoach42" '+(mode==='study'?'open':'')+'><summary>How to present this answer</summary><div class="spoken42"><h3>Start the conversation</h3><p>'+esc(a[0])+'</p></div><div class="decision42"><h3>Make the next decision</h3><p>'+esc(a[1])+'</p></div><p class="muted">'+(c.worked?'Now study the complete worked interview below.':'Continue with the model outline and follow-up below. This is an opening and next decision, not a complete interview.')+'</p></details>'
}
function labCoaching42(id,i){
 const a=LAB42[id+'-'+i];if(!a)return '';
 return '<section class="lab-coach42"><h3>Make the differences concrete</h3><p>'+esc(a[0])+'</p><div class="spoken42"><h3>How to present your decision</h3><p>'+esc(a[1])+'</p></div></section>'
}
// Recover only explicitly recorded completions from known same-origin backup keys.
// Keep an independent monotonic coverage journal. Never infer completion from a last lesson,
// a total count, or a visited page. Recovered/manual flags without a timestamp do not earn activity.
const JOURNAL42=KEY37+'-coverage-journal';
const backupKeys42=[KEY37+'-before-v4',KEY37+'-pre-restore',KEY37+'-before-v42'];
const validKey42=k=>allStudy36().some(x=>x.key===k);
function knownCoverage42(b){
 let out={}; if(!plain37(b)||!plain37(b.lessons)||!plain37(b.cases)||!plain37(b.settings))return out;
 for(const l of L){const x=b.lessons[l.id];if(x&&(x.studied32||x.learned))out[l.id]=x.studiedAt32||x.learnedAt||true}
 for(let i=0;i<FP34.length;i++){const x=b.v3?.firstPrinciples34?.read?.[i];if(x===true||(Number.isFinite(x)&&x>0))out['fp'+i]=x}
 for(let i=0;i<DECOMP33.length;i++){const x=b.v3?.decomp33?.read?.[i];if(x===true||(Number.isFinite(x)&&x>0))out['dc'+i]=x}
 return out
}
function journal42(){try{const a=JSON.parse(localStorage.getItem(JOURNAL42)||'{}');return plain37(a)?a:{}}catch{return {}}}
function retainCoverage42(k,t=true){
 if(!validKey42(k)||hasLesson37(k))return false;
 t=Number.isFinite(t)&&t>0&&t<=Date.now()?t:true;
 if(k.startsWith('fp')){const s=fpState();s.read=s.read||{};s.read[+k.slice(2)]=t}
 else if(k.startsWith('dc')){const s=dcState();s.read=s.read||{};s.read[+k.slice(2)]=t}
 else{const x=state(k);x.studied32=true;if(typeof t==='number')x.studiedAt32=t}
 return true
}
const priorSave42=save;
save=function(){priorSave42();try{if(memStorage){const j=journal42(),now=knownCoverage42(S);for(const [k,t] of Object.entries(now)){if(!j[k]||(j[k]===true&&typeof t==='number'))j[k]=t}localStorage.setItem(JOURNAL42,JSON.stringify(j))}}catch{}}
function recoverCoverage42(){
 let found=0;try{
  if(!localStorage.getItem(KEY37+'-before-v42'))localStorage.setItem(KEY37+'-before-v42',JSON.stringify(S));
  const j=journal42();for(const name of backupKeys42){try{const b=JSON.parse(localStorage.getItem(name)||'null');for(const [k,t] of Object.entries(knownCoverage42(b))){if(!j[k]||(j[k]===true&&typeof t==='number'))j[k]=t}}catch{}}
  for(const [k,t] of Object.entries(j))if((t===true||(Number.isFinite(t)&&t>0))&&retainCoverage42(k,t))found++;
  save();
 }catch{}return found
}
let restoredCount42=recoverCoverage42(), pendingCoverage42=new Set();
function recoveryPage42(){
 pendingCoverage42=new Set();const a=allStudy36(),count=a.filter(x=>x.done).length;
 show('<button class="ghost" onclick="progress()">‹ Progress</button><h1>Restore studied lessons</h1><section class="card"><h2>'+count+' / '+a.length+' already recorded</h2><p>If you studied on an older version or in another browser, select only the lessons you already finished. Existing completions and notes stay untouched. This marks reading, not a quiz, independent mastery or a streak.</p><p class="muted">If you still have the previous app, export its JSON backup there and merge it from Progress. The installed Home Screen app and Safari may store separate data.</p>'+(restoredCount42?'<p class="success37">'+restoredCount42+' earlier completions recovered from this browser’s backups.</p>':'')+'</section>'+['First principles','Decomposition','Core foundations'].map(g=>'<section class="card restore-list42"><h2>'+g+'</h2>'+a.filter(x=>x.group===g).map(x=>'<label class="restore-row42"><input type="checkbox" '+(x.done?'checked disabled':'onchange="toggleCoverage42(\''+x.key+'\',this.checked)"')+'><span><b>'+esc(x.title)+'</b><small>'+(x.done?'Already studied':'Select if already studied')+'</small></span></label>').join('')+'</section>').join('')+'<section class="card"><p id="restoreSelection42" aria-live="polite">No additional lessons selected.</p><button class="primary block" id="restoreConfirm42" onclick="applyCoverage42()" disabled>Mark selected as studied</button><button class="block" onclick="progress()">Cancel</button></section>','progress')
}
function toggleCoverage42(k,yes){if(!validKey42(k)||hasLesson37(k))return;if(yes)pendingCoverage42.add(k);else pendingCoverage42.delete(k);const n=pendingCoverage42.size,el=document.getElementById('restoreSelection42'),b=document.getElementById('restoreConfirm42');if(el)el.textContent=n?n+' additional lesson'+(n===1?'':'s')+' selected.':'No additional lessons selected.';if(b)b.disabled=!n}
function applyCoverage42(){if(!pendingCoverage42.size)return;let n=0;for(const k of pendingCoverage42)if(retainCoverage42(k))n++;pendingCoverage42.clear();save();const s=snapshot36();show('<section class="card hero done37"><h1>Progress restored</h1><p>'+n+' prior completion'+(n===1?' was':'s were')+' recorded. You now have '+s.count+' / '+s.total+' foundations studied. No retroactive streak or assessment credit was added.</p><button class="primary block" onclick="learn()">Continue learning</button><button class="block" onclick="progress()">View progress</button></section>','progress')}
