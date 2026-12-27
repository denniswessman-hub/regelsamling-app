import {initFinalExercise} from './slutovning.mjs';
import {initAspirantView} from './aspirant.mjs?v=2026-12-27.2';
import {buildIndex,search,fold,snippet,highlight,escapeHTML as esc} from './core.mjs';
const $=s=>document.querySelector(s);
const icons={
flag:'<path d="M5 21V4m0 0c5-5 9 4 15 0v11c-6 4-10-5-15 0"/>',
link:'<path d="m9 15 6-6m-5-3 2-2a5.66 5.66 0 0 1 8 8l-3 3m-3 3-2 2a5.66 5.66 0 0 1-8-8l3-3"/>',
swap:'<path d="M3 7h17l-4-4M21 17H4l4 4"/>',
shuffle:'<path d="M3 5h2c6 0 8 14 14 14h2l-3-3m3 3-3 3M3 19h2c2 0 3-1 5-4m4-6c2-3 3-4 5-4h2l-3-3m3 3-3 3"/>',
down:'<path d="m6 9 6 6 6-6"/>',
play:'<path d="M6 4v16l13-8z"/>',
pause:'<path d="M8 5v14m8-14v14" stroke-width="3"/>',
check:'<path d="m4 12 5 5L20 6"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
moon:'<path d="M20.5 13A8.5 8.5 0 0 1 11 3.5 8.5 8.5 0 1 0 20.5 13Z"/>',
search:'<circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 4.5 4.5"/>',
book:'<path d="M12 5c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1Zm0 0v15"/>',
bookmark:'<path d="M6 3h12v18l-6-4-6 4z"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.2"/>',
calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>',
download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
x:'<path d="m6 6 12 12M6 18 18 6"/>',
arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
'arrow-left':'<path d="M20 12H4m6-6-6 6 6 6"/>',
cap:'<path d="m2 9 10-5 10 5-10 5-10-5Zm4 2v6q6 4 12 0v-6m4-2v7"/>',
list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.3M3 12h.3M3 19h.3"/>',
external:'<path d="M9 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4M14 3h7v7m0-7L10 14"/>',
chevron:'<path d="m9 6 6 6-6 6"/>',
lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V3H3v13h5"/>',
refresh:'<path d="M20 6v5h-5M4 18v-5h5"/><path d="M5 8a8 8 0 0 1 13-3l2 3M4 16l2 3a8 8 0 0 0 13-3"/>'
};
function drawIcons(scope=document){scope.querySelectorAll('i[data-icon]').forEach(i=>{i.setAttribute('aria-hidden','true');i.innerHTML='<svg viewBox="0 0 24 24">'+(icons[i.dataset.icon]||icons.book)+'</svg>';});}
drawIcons();
initAspirantView(document.querySelector('#aspirant-view'));
let data,index=[],lawMap=new Map(),recordMap=new Map(),saved=new Set(),currentTerms=[],rows=[],toastTimer,debounce,installPrompt,lastFocus;
const compactSearch=matchMedia('(max-width: 590px)');
function setSearchHint(){
  $('#query').placeholder=compactSearch.matches ? 'Sök ord eller lagrum' : 'Sök på t.ex. husrannsakan eller RB 24:8';
}
setSearchHint();
compactSearch.addEventListener('change',setSearchHint);
const finalExercise=initFinalExercise($('#slutovning-view'),drawIcons,syncHash,toast);
let state={view:'search',query:'',law:'',chapter:'',limit:30,current:null};
try{const raw=JSON.parse(localStorage.getItem('regelsamling.saved.v1')||'[]');if(Array.isArray(raw))saved=new Set(raw.filter(x=>typeof x==='string'));}catch{}
function toast(s){$('#toast').textContent=s;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2800);}
function syncHash(){const p=new URLSearchParams();if(state.view!=='search')p.set('vy',state.view);if(state.view==='slutovning')finalExercise.writeURL(p);if(state.query)p.set('q',state.query);if(state.law)p.set('lag',state.law);if(state.chapter)p.set('kap',state.chapter);if(state.current)p.set('lagrum',state.current);history.replaceState(null,'',location.pathname+location.search+(p.size?'#'+p:''));}
function navigate(view,{scroll=true}={}){if(!data)return;if(view!=='slutovning')finalExercise.pause();state.view=view;document.querySelectorAll('.view').forEach(v=>v.classList.toggle('hidden',v.id!==view+'-view'));document.querySelectorAll('[data-view]').forEach(b=>{b.classList.toggle('active',b.dataset.view===view);if(b.closest('nav'))b.setAttribute('aria-current',b.dataset.view===view?'page':'false');});$('#breadcrumb').innerHTML='Regelsamlingen <span>/</span> '+({search:'Sök & hitta',browse:'Alla författningar',saved:'Sparade lagrum',aspirant:'Inför aspiranten',slutovning:'Slutövningen',about:'Om regelsamlingen'}[view]);if(view==='saved')renderSaved();if(view==='browse')renderLaws();syncHash();if(scroll)window.scrollTo({top:0,behavior:'instant'});}
function renderChapters(){const l=lawMap.get(state.law);const el=$('#chapter-filter');const chapters=l?.chapters||[];if(!chapters.some(c=>c.id===state.chapter))state.chapter='';el.disabled=!chapters.length;el.innerHTML='<option value="">'+(chapters.length?'Alla kapitel':l?'Inga kapitel i urvalet':'Välj kapitel')+'</option>'+chapters.map(c=>'<option value="'+esc(c.id)+'">'+esc(c.title)+'</option>').join('');el.value=state.chapter;}
function chooseLaw(id){state.law=id;state.chapter='';state.query='';state.limit=40;$('#query').value='';$('#law-filter').value=id;renderChapters();navigate('search');runSearch();}
function lawCard(law){
  return `<button class="law-card" data-law="${esc(law.id)}">
    <span class="law-symbol">${esc(law.abbr)}</span><i data-icon="arrow"></i>
    <strong>${esc(law.name)}</strong><span class="count">${law.count} bestämmelser</span>
  </button>`;
}
function renderLaws(){
  const q=fold($('#browse-query').value);
  const laws=data.laws.filter(l=>fold([l.title,l.name,l.id.replace('-',':'),...l.aliases].join(' ')).includes(q));
  $('#all-laws').innerHTML=laws.length ? laws.map(law=>{
    const chapters=law.chapters.filter(c=>c.id!=='overgang').length;
    const source=law.kind==='fap' ? law.version : 'SFS '+law.id.replace('-',':');
    return `<button class="all-law" data-law="${esc(law.id)}">
      <span class="law-symbol">${esc(law.kind==='fap'?'FAP':law.abbr||'§')}</span>
      <span><strong>${esc(law.name)}</strong>
        <small>${esc(source)} · ${law.count} ${law.count===1?'bestämmelse':'bestämmelser'}${chapters?' · '+chapters+' kapitel':''}</small>
      </span>
      <i data-icon="chevron"></i>
    </button>`;
  }).join('') : '<div class="empty"><h2>Ingen författning hittades</h2><p>Prova ett kortare namn eller ett SFS-nummer.</p></div>';
  drawIcons($('#all-laws'));
}
function resultCard(r,terms=[]){return '<article class="result-card"><button class="result-open" data-record="'+esc(r.id)+'"><span class="record-law">'+esc(r.lawInfo.name)+'</span><h3>'+esc(r.title)+(r.heading?'<span>'+esc(r.heading)+'</span>':'')+'</h3>'+(r.repealed?'<span class="tag gray">Upphävd / omnumrerad</span>':'')+(r.type==='transition'?'<span class="tag gray">Övergångsbestämmelse</span>':'')+(r.timing?'<span class="tag orange">Tidsmarkerad lydelse</span>':'')+'<p>'+highlight(snippet(r,terms),terms)+'</p></button><button class="icon-button save-btn '+(saved.has(r.id)?'saved':'')+'" data-save="'+esc(r.id)+'" aria-label="'+(saved.has(r.id)?'Ta bort sparat lagrum':'Spara lagrummet')+'" aria-pressed="'+saved.has(r.id)+'"><i data-icon="bookmark"></i></button></article>';}
function runSearch(){if(!data)return;state.query=$('#query').value;state.law=$('#law-filter').value;state.chapter=$('#chapter-filter').value;$('#clear-query').classList.toggle('hidden',!state.query);const active=!!(state.query.trim()||state.law||state.chapter);$('#reset-filters').classList.toggle('hidden',!active);$('#search-home').classList.toggle('hidden',active);$('#search-results').classList.toggle('hidden',!active);if(!active){rows=[];currentTerms=[];syncHash();return;}
const result=search(index,state.query,{law:state.law,chapter:state.chapter});rows=result.records;currentTerms=result.query.terms;
const title=state.query.trim()?rows.length+(rows.length===1?' träff':' träffar'):(lawMap.get(state.law)?.name||'Regelsamlingen');
$('#search-results').innerHTML='<div class="result-summary"><strong>'+esc(title)+'</strong>'+(state.query.trim()?'':'<span>'+rows.length+' lagrum i urvalet</span>')+'</div>'+(rows.length?rows.slice(0,state.limit).map(r=>resultCard(r,currentTerms)).join('')+(rows.length>state.limit?'<button class="load-more" id="load-more">Visa fler · '+Math.min(state.limit,rows.length)+' av '+rows.length+'</button>':''):'<div class="empty"><i data-icon="search"></i><h2>Ingen träff den här gången.</h2><p>Prova färre ord, en annan formulering eller ta bort filtren. Sökningen hittar ord som finns i källtexten.</p><button class="text-button" id="clear-all">Rensa sökning och filter →</button></div>');
drawIcons($('#search-results'));syncHash();}
function renderSaved(){$('#saved-count').textContent=saved.size;const rs=index.filter(r=>saved.has(r.id));$('#saved-results').innerHTML=rs.length?'<div class="result-summary"><strong>'+rs.length+(rs.length===1?' sparat lagrum':' sparade lagrum')+'</strong></div>'+rs.map(r=>resultCard(r)).join(''):'<div class="empty"><i data-icon="bookmark"></i><h2>Inga sparade lagrum än</h2><p>Tryck på bokmärket vid ett lagrum för att spara det här.</p><button class="text-button" data-view="search">Sök efter lagrum →</button></div>';drawIcons($('#saved-results'));}
function toggleSave(id){if(saved.has(id))saved.delete(id);else saved.add(id);try{localStorage.setItem('regelsamling.saved.v1',JSON.stringify([...saved]));}catch{toast('Sparat för denna session. Lagring är inte tillgänglig.');}$('#saved-count').textContent=saved.size;document.querySelectorAll('[data-save]').forEach(b=>{const on=saved.has(b.dataset.save);b.classList.toggle('saved',on);b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',on?'Ta bort sparat lagrum':'Spara lagrummet');});if(state.current)syncReaderSave();if(state.view==='saved')renderSaved();}
function syncReaderSave(){const on=saved.has(state.current);$('#save-record').classList.toggle('saved',on);$('#save-record').setAttribute('aria-pressed',String(on));$('#save-record').setAttribute('aria-label',on?'Ta bort sparat lagrum':'Spara lagrummet');}
function openRecord(id,{hash=true}={}){const r=recordMap.get(id);if(!r)return;state.current=id;$('#reader-law').textContent=r.lawInfo.title;$('#reader-title').textContent=r.title;$('#reader-heading').textContent=r.heading||r.chapterTitle||'';$('#reader-tags').innerHTML=(r.amendment?'<span class="tag">Ändrings-SFS '+esc(r.amendment)+'</span>':'')+(r.repealed?'<span class="tag gray">Upphävd / omnumrerad</span>':'')+(r.lawInfo.kind==='fap'?'<span class="tag">'+esc(r.lawInfo.version)+'</span>':'');
let body=(r.timing?'<div class="timing"><strong>Källans tidsmarkering</strong><br/>'+esc(r.timing)+'</div>':'');
body+=r.paragraphs.map(p=>'<p class="'+(/^\d+\.|^[a-z]\)/.test(p)?'numbered':'')+'">'+highlight(p,currentTerms)+'</p>').join('');
if(r.table?.length)body+='<div class="legal-table"><table>'+r.table.map((row,i)=>'<tr>'+row.map(c=>'<'+(i?'td':'th')+'>'+highlight(c,currentTerms)+'</'+(i?'td':'th')+'>').join('')+'</tr>').join('')+'</table></div>';
if(r.afterTable)body+='<p>'+esc(r.afterTable)+'</p>';
if(r.advice?.length)body+='<div class="advice">'+r.advice.map(p=>'<p>'+highlight(p,currentTerms)+'</p>').join('')+'</div>';
$('#reader-body').innerHTML=body;$('#source-link').href=r.lawInfo.source;const siblings=index.filter(x=>x.law===r.law);const position=siblings.findIndex(x=>x.id===id);$('#previous-record').disabled=position===0;$('#next-record').disabled=position===siblings.length-1;syncReaderSave();if(!$('#reader').open){lastFocus=document.activeElement;$('#reader').showModal();document.body.classList.add('reading');}$('#reader-scroll').scrollTop=0;if(hash)syncHash();}
function closeReader(){if($('#reader').open)$('#reader').close();state.current=null;document.body.classList.remove('reading');syncHash();if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true});}
function restoreURL(){if(!data)return;const p=new URLSearchParams(location.hash.slice(1));const view=p.get('vy')||'search';state.view=['search','browse','saved','aspirant','slutovning','about'].includes(view)?view:'search';if(state.view==='slutovning')finalExercise.restore(p);state.query=p.get('q')||'';state.law=lawMap.has(p.get('lag'))?p.get('lag'):'';state.chapter=p.get('kap')||'';$('#query').value=state.query;$('#law-filter').value=state.law;renderChapters();const id=p.get('lagrum');const validRecord=recordMap.has(id);if($('#reader').open&&!validRecord)closeReader();navigate(state.view,{scroll:false});runSearch();if(validRecord)openRecord(id);}
document.addEventListener('click',e=>{const b=e.target.closest('button,a.brand,a.mobile-brand');if(!b)return;if(b.matches('a.brand,a.mobile-brand')){e.preventDefault();state.query='';state.law='';state.chapter='';$('#query').value='';$('#law-filter').value='';renderChapters();navigate('search');runSearch();}else if(b.dataset.view)navigate(b.dataset.view);else if(b.dataset.law)chooseLaw(b.dataset.law);else if(b.dataset.query){$('#query').value=b.dataset.query;$('#law-filter').value='';state.chapter='';state.law='';renderChapters();state.limit=30;runSearch();}else if(b.dataset.record)openRecord(b.dataset.record);else if(b.dataset.save)toggleSave(b.dataset.save);else if(b.id==='load-more'){state.limit+=40;runSearch();}else if(['clear-all','reset-filters'].includes(b.id)){chooseLaw('');$('#query').focus();}});
$('#search-form').addEventListener('submit',e=>{e.preventDefault();clearTimeout(debounce);state.limit=30;runSearch();});
$('#query').addEventListener('input',()=>{clearTimeout(debounce);state.limit=30;debounce=setTimeout(runSearch,130);});
$('#clear-query').onclick=()=>{$('#query').value='';state.limit=30;runSearch();$('#query').focus();};
$('#law-filter').onchange=()=>{state.law=$('#law-filter').value;state.chapter='';state.limit=40;renderChapters();runSearch();};
$('#chapter-filter').onchange=()=>{state.limit=40;runSearch();};
$('#browse-query').oninput=renderLaws;
$('#close-reader').onclick=closeReader;
$('#reader').addEventListener('cancel',e=>{e.preventDefault();closeReader();});
$('#reader').addEventListener('click',e=>{if(e.target===$('#reader')){const b=$('#reader').getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right)closeReader();}});
$('#save-record').onclick=()=>{if(state.current)toggleSave(state.current);};
for(const [selector,delta]of[['#previous-record',-1],['#next-record',1]])$(selector).onclick=()=>{const r=recordMap.get(state.current),siblings=index.filter(x=>x.law===r.law),next=siblings[siblings.findIndex(x=>x.id===r.id)+delta];if(next)openRecord(next.id);};
$('#browse-record-law').onclick=()=>{const r=recordMap.get(state.current);closeReader();chooseLaw(r.law);if(r.chapter){state.chapter=r.chapter;$('#chapter-filter').value=r.chapter;runSearch();}};
$('#copy-record').onclick=async()=>{const r=recordMap.get(state.current);if(!r)return;const text=[r.lawInfo.title,r.title,...r.paragraphs,...(r.table||[]).map(row=>row.join(' — ')),r.afterTable||'',...(r.advice||[]),r.timing?'Tidsmarkering: '+r.timing:'','Underlag kontrollerat 2026-11-17',r.lawInfo.source].filter(Boolean).join('\n\n');try{await navigator.clipboard.writeText(text);toast('Lagrummet kopierat');}catch{toast('Kopiering kunde inte slutföras. Markera texten och kopiera.');}};
document.addEventListener('keydown',e=>{if(e.key==='/'&&!['INPUT','SELECT','TEXTAREA'].includes(document.activeElement.tagName)&&!$('#reader').open){e.preventDefault();navigate('search');$('#query').focus();}});
window.addEventListener('hashchange',restoreURL);

function applyTheme(theme,{persist=false}={}){
 theme=theme==='light'?'light':'dark';
 document.documentElement.dataset.theme=theme;
 document.querySelector('meta[name="theme-color"]').content=theme==='dark'?'#0e1624':'#f5f7fb';
 document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]').content=theme==='dark'?'black-translucent':'default';
 const action=theme==='dark'?'Växla till ljust läge':'Växla till mörkt läge';
 for(const id of ['#theme-toggle','#theme-about']){const button=$(id);button.setAttribute('aria-label',action);button.title=action;button.querySelector('i').dataset.icon=theme==='dark'?'sun':'moon';drawIcons(button);}
 if(persist){try{localStorage.setItem('regelsamling.theme.v1',theme);}catch{toast('Visningen ändras för den här sessionen.');}}
}
applyTheme(document.documentElement.dataset.theme);
for(const id of ['#theme-toggle','#theme-about'])$(id).onclick=()=>applyTheme(document.documentElement.dataset.theme==='dark'?'light':'dark',{persist:true});
window.addEventListener('storage',event=>{if(event.key==='regelsamling.theme.v1')applyTheme(event.newValue);});

function showInstall(){$('#native-install').classList.toggle('hidden',!installPrompt);$('#install-dialog').showModal();}
for(const s of ['#install-desktop','#install-top','#offline-status','#install-about'])$(s).onclick=showInstall;
$('#close-install').onclick=()=>$('#install-dialog').close();
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;});
$('#native-install').onclick=async()=>{if(installPrompt){await installPrompt.prompt();installPrompt=null;$('#install-dialog').close();}};
async function updateOfflineStatus(){try{const keys=await caches.keys();const ready=keys.some(k=>k.startsWith('regelsamling-'));if(ready){$('#offline-status').innerHTML='<span class="status-dot"></span>Tillgänglig offline';$('#offline-status').classList.add('ready');}}catch{}}

let refreshBusy=false;
function setRefreshBusy(value){
 refreshBusy=value;
 for(const id of ['#refresh-app','#check-update']){$(id).disabled=value;$(id).setAttribute('aria-busy',String(value));}
}
function updateMessage(message){$('#update-status').textContent=message;toast(message);}
function waitForWorker(worker){
 return new Promise((resolve,reject)=>{
  const finish=error=>{clearTimeout(timer);worker.removeEventListener('statechange',changed);error?reject(error):resolve();};
  const changed=()=>{if(['installed','activated'].includes(worker.state))finish();else if(worker.state==='redundant')finish(new Error('Installation failed'));};
  const timer=setTimeout(()=>finish(new Error('Installation timeout')),20000);
  worker.addEventListener('statechange',changed);changed();
 });
}
function activateUpdate(worker){
 return new Promise((resolve,reject)=>{
  const finish=error=>{clearTimeout(timer);navigator.serviceWorker.removeEventListener('controllerchange',changed);error?reject(error):resolve();};
  const changed=()=>finish();
  const timer=setTimeout(()=>finish(new Error('Activation timeout')),12000);
  navigator.serviceWorker.addEventListener('controllerchange',changed);
  worker.postMessage({type:'ACTIVATE'});
 });
}
async function refreshApp(){
 if(refreshBusy)return;
 clearTimeout(debounce);if(data){runSearch();syncHash();}
 setRefreshBusy(true);$('#update-status').textContent='Söker efter senaste appversionen…';toast('Uppdaterar appen…');
 try{
  const reg='serviceWorker' in navigator?await navigator.serviceWorker.getRegistration():null;
  if(!reg?.waiting){
   if(navigator.onLine===false)throw new Error('Offline');
   if(reg){
    if(reg.installing)await waitForWorker(reg.installing);
    await reg.update();
    if(reg.installing)await waitForWorker(reg.installing);
   }else{
    const probe=await fetch('./index.html?refresh='+Date.now(),{cache:'no-store',signal:AbortSignal.timeout(15000)});
    if(!probe.ok)throw new Error('Refresh failed');
   }
  }
  if(reg?.waiting)await activateUpdate(reg.waiting);
  try{sessionStorage.setItem('regelsamling.refreshed','1');}catch{}
  location.reload();
 }catch{
  updateMessage('Kunde inte uppdatera. Kontrollera internetanslutningen och försök igen. Sparade lagrum finns kvar.');
  setRefreshBusy(false);
 }
}
$('#check-update').onclick=refreshApp;
$('#refresh-app').onclick=refreshApp;

async function setupOffline(){if(!('serviceWorker'in navigator))return;try{const hadController=!!navigator.serviceWorker.controller;const reg=await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'});reg.addEventListener('updatefound',()=>{const worker=reg.installing;worker?.addEventListener('statechange',()=>{if(worker.state==='installed'){updateOfflineStatus();if(hadController&&reg.waiting)toast('En ny version finns. Tryck på uppdateringsknappen.');}});});await navigator.serviceWorker.ready;updateOfflineStatus();}catch{}}
try{
const res=await fetch('./assets/regelsamling.json');if(!res.ok)throw new Error('HTTP '+res.status);data=await res.json();index=buildIndex(data);lawMap=new Map(data.laws.map(l=>[l.id,l]));recordMap=new Map(index.map(r=>[r.id,r]));saved=new Set([...saved].filter(id=>recordMap.has(id)));$('#saved-count').textContent=saved.size;
$('#law-filter').innerHTML='<option value="">Alla författningar</option>'+data.laws.map(l=>'<option value="'+esc(l.id)+'">'+esc(l.name)+'</option>').join('');
$('#featured-laws').innerHTML=['1984-387','1942-740','1962-700','2009-400'].map((id,i)=>lawCard(lawMap.get(id),i)).join('');drawIcons($('#featured-laws'));renderLaws();restoreURL();setupOffline();try{if(sessionStorage.getItem('regelsamling.refreshed')){sessionStorage.removeItem('regelsamling.refreshed');toast('Appen har laddats om.');}}catch{}
}catch(err){$('#search-home').classList.add('hidden');$('#load-error').classList.remove('hidden');console.error('Regelsamlingen kunde inte laddas',err);}
