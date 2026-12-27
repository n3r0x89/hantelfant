/* ---------- Helfer ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const num=v=>{const x=parseFloat(String(v??'').replace(',','.'));return isFinite(x)?x:0};
const fmt=(n,d=2)=>(+n||0).toLocaleString('de-DE',{maximumFractionDigits:d});
const vol=v=>v>=1000?fmt(v/1000,1)+' t':fmt(v,0)+' kg';
const dur=ms=>{const m=Math.round(ms/60000);return m>=60?Math.floor(m/60)+' h '+(m%60)+' min':m+' min'};
const clock=s=>{s=Math.max(0,Math.floor(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return(h?h+':'+String(m).padStart(2,'0'):m)+':'+String(x).padStart(2,'0')};
const dday=t=>new Date(t).toLocaleDateString('de-DE',{weekday:'short',day:'2-digit',month:'2-digit',year:'2-digit'});
const e1=(kg,r)=>r<=1?kg:kg*(1+r/30);
const r25=x=>Math.round(x*4)/4;

/* ---------- Speicher ---------- */
const KEY='hantelfant.v1';let memCopy=null;
function load(){try{const r=localStorage.getItem(KEY)||localStorage.getItem('kraftlog.v1');if(r)return JSON.parse(r)}catch(e){}return memCopy}
function save(){memCopy=S;S.mt=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(typeof cloudTouch==="function")cloudTouch()}
const DEF={sex:'m',rest:90,incBar:2.5,incDb:2,incMa:5};
let S=load();
if(!S){S={v:1,custom:[],routines:[],workouts:[],active:null,settings:{...DEF}};
  const mk=(n,s,a,b)=>({exId:slug(n),sets:s,rmin:a,rmax:b,rest:a<=6?150:90});
  S.routines.push({id:uid(),name:'Ganzkörper A (Beispiel)',items:[mk('Kniebeugen',3,5,8),mk('Bankdrücken',3,6,10),mk('Rudern am Kabel sitzend',3,8,12),mk('Seitheben',3,12,15),mk('Beinbeuger sitzend',2,10,15)]});
  S.routines.push({id:uid(),name:'Ganzkörper B (Beispiel)',items:[mk('Rumänisches Kreuzheben',3,6,10),mk('Schrägbankdrücken (Multipresse)',3,8,12),mk('Latzug breit',3,8,12),mk('Beinpresse',3,10,15),mk('Trizepsdrücken am Kabel (Seil)',2,10,15)]});
  save()}
S.settings={...DEF,...S.settings};
let MAP={};const reMap=()=>{MAP={};for(const x of BASE.concat(S.custom))MAP[x.id]=x};reMap();
/* ---------- Equipment, Synonyme, Übungsfamilien ---------- */
const NORM=s=>String(s||'').toLowerCase().replace(/ß/g,'ss').normalize('NFKD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const curGymId=()=>(S.active&&S.active.gym)||S.settings.gym||null;
function OFF(gid){const g=GYMS().find(x=>x.id===(gid===undefined?curGymId():gid));return (g&&g.off)||S.settings.equipOff||[]}
const avail=x=>!OFF().includes(x.e);
const onlyMine=()=>S.settings.onlyMine!==false&&OFF().length>0;
const SYN_X={'bankdru-cken':'bench press flachbank brust drücken','latzug-breit':'lat pulldown latziehen','rudern-am-gera-t':'seated row machine rudermaschine brustpolster','beinpresse':'leg press 45 grad beinpresse 45','kniebeugen':'squat back squat','kreuzheben':'deadlift','klimmzu-ge':'pull up klimmzug','dips':'dip barren','butterfly':'pec deck fly maschine','seitheben':'lateral raise schulter','face-pulls':'face pull rear delt','hip-thrust':'glute bridge hüftstoß','wadenheben-stehend':'calf raise waden','beinstrecker':'leg extension','beinbeuger-liegend':'leg curl hamstring','plank':'unterarmstütz brett','crunches':'bauchpresse sit up'};
let SYNIDX=null;
function synOf(id){if(!SYNIDX){SYNIDX={};const add=(n,t)=>{const i=slug(n);SYNIDX[i]=(SYNIDX[i]||'')+' '+t};
  for(const[k,v]of Object.entries(HEVY))add(v,k);for(const[k,v]of Object.entries(HEVY_DE))add(v,k);
  for(const[k,v]of Object.entries(SYN_X))SYNIDX[k]=(SYNIDX[k]||'')+' '+v;for(const k in SYNIDX)SYNIDX[k]=NORM(SYNIDX[k])}return SYNIDX[id]||''}
function exHit(x,q){if(!q)return true;const hay=NORM(x.n+' '+x.m+' '+x.e)+' '+synOf(x.id);return q.split(' ').every(w=>hay.includes(w))}
const FAMR=[['Wadenheben',/wadenheben/],['Reverse Fliegende & hintere Schulter',/reverse (fliegende|butterfly)|vorgebeugtes seitheben/],['Bankdrücken',/bankdrucken|floor press|squeeze press/],['Brustpresse',/brustpresse/],
 ['Fliegende & Butterfly',/fliegende|butterfly|crossover/],['Latzug',/latzug/],['Aufrechtes Rudern',/aufrechtes rudern/],['Rudern',/rudern|seal row|renegade/],['Klimmzüge',/klimmzu|pull ups|muscle ups/],
 ['Kreuzheben',/kreuzheben|rack pulls/],['Ausfallschritte & Split Squats',/ausfallschritt|split squat|lunge/],['Beinpresse',/beinpresse/],['Kniebeugen',/kniebeug|squat|hackenschmidt/],
 ['Beinbeuger',/beinbeuger/],['Beinstrecker',/beinstrecker/],['Hip Thrust & Glute Bridge',/hip thrust|glute bridge/],['Gesäß-Kickbacks',/glute kickback|kabel kickbacks/],
 ['Trizeps',/trizeps|french press|jm press|kurzhantel uberkopfdrucken|^kickbacks$/],['Unterarme',/handgelenk|reverse curls|wrist roller/],['Bizeps-Curls',/curl/],
 ['Schulterdrücken',/schulterdruck|schulterpresse|arnold|push press|landmine press/],['Seitheben',/seitheben|y raises/],['Frontheben',/frontheben/],['Shrugs',/shrug/],
 ['Dips',/dips|dip maschine/],['Liegestütze',/liegestutz/],['Crunches & Sit-ups',/crunch|sit ups|v ups|jackknife/],['Bein- & Knieheben',/^(?!seitlich).*(beinheben|knieheben)/],['Plank & Stütz',/plank|seitstutz|shoulder taps/],
 ['Ab- & Adduktion',/abdukt|adduktion|adduktoren|clamshell|monster walks/],['Ausdauergeräte',/laufband|crosstrainer|rudergerat|ergometer|air bike|stepper|treppensteiger|skierg/]];
const FAMC={};const famOf=x=>{if(x.id.startsWith('c_'))return null;if(x.id in FAMC)return FAMC[x.id];const n=NORM(x.n);let r=null;for(const[f,re]of FAMR)if(re.test(n)){r=f;break}return FAMC[x.id]=r};
let famOpen={};
function grouped(list,row){const cnt={};for(const x of list){const f=famOf(x);if(f)cnt[f]=(cnt[f]||0)+1}
  const done=new Set(),out=[],key=[];
  for(const x of list){const f=famOf(x);if(!f||cnt[f]<2){out.push(row(x));key.push(x.n);continue}if(done.has(f))continue;done.add(f);key.push(f);
    const mem=list.filter(y=>famOf(y)===f),op=famOpen[f];
    out.push(`<div class="it fam" data-act="famT" data-fam="${esc(f)}">${thumb(mem[0])}<div class="grow"><b>${esc(f)}</b><small>${mem.length} Varianten · ${esc([...new Set(mem.map(y=>y.e))].slice(0,3).join(', '))}</small></div><span class="mute">${op?'▾':'▸'}</span></div>`+(op?`<div class="famin">${mem.map(row).join('')}</div>`:''))}
  return out.map((o,i)=>[key[i],o]).sort((a,b)=>a[0].localeCompare(b[0],'de')).map(a=>a[1]).join('')}
function hiddenNote(all,shown,act){const n=all-shown;return n>0?`<div class="sm mute" style="margin:4px 0 8px">${n} Übungen ausgeblendet (nicht in deinem Studio) · <button class="ghost sm" style="min-height:28px;padding:0 6px" data-act="${act}">alle zeigen</button></div>`:''}
function routineHints(items){const ex=items.map(i=>EX(i.exId)),out=[];if(!ex.length)return '';
  const fc={};for(const x of ex){const f=famOf(x);if(f)fc[f]=(fc[f]||0)+1}
  for(const[f,c]of Object.entries(fc))if(c>=3)out.push(`${c}× ${f} – evtl. eine Variante durch eine andere Bewegung ersetzen.`);
  const push=ex.filter(x=>['Brust','Schultern','Trizeps'].includes(x.m)).length,pull=ex.filter(x=>['Rücken','Bizeps','Nacken'].includes(x.m)).length,legs=ex.filter(x=>['Quadrizeps','Beinbeuger','Gesäß','Waden','Adduktoren','Abduktoren'].includes(x.m)).length;
  if(push>=3&&pull===0&&legs<ex.length/2)out.push('Viel Drücken, aber keine Zugübung – Rudern oder Latzug ergänzen?');
  if(pull>=3&&push===0&&legs<ex.length/2)out.push('Viel Ziehen, aber keine Drückübung – Brust oder Schulter ergänzen?');
  const na=ex.filter(x=>!avail(x));if(na.length&&OFF().length)out.push(`${na.map(x=>x.n).join(', ')}: Equipment gibt es in deinem Studio nicht.`);
  return out.length?`<div class="card" style="border-left:4px solid var(--yel);margin:10px 0"><b class="sm">Hinweise</b>${out.map(t=>`<div class="sm mute" style="margin-top:4px">• ${esc(t)}</div>`).join('')}</div>`:''}
function equipSheet(){const gid=window._eqg,g=GYMS().find(x=>x.id===gid),off=g?(g.off||S.settings.equipOff||[]):(S.settings.equipOff||[]);
  return `${head('Equipment'+(g?' – '+esc(g.name):''))}<p class="sm mute" style="margin-top:0">Hake ab, was es ${g?'in diesem Studio':'bei dir'} gibt. Übungen mit fehlendem Equipment blendet die App in der Suche aus und der Plan-Assistent lässt sie weg.</p>
  <div class="list">${EQUIP.map(e=>`<label class="it" style="cursor:pointer"><input type="checkbox" data-f="eqc" data-e="${esc(e)}" ${off.includes(e)?'':'checked'} style="width:24px;min-height:24px"><div class="grow">${esc(e)}<small>${(n=>n+(n===1?' Übung':' Übungen'))(ALL().filter(x=>x.e===e).length)}</small></div></label>`).join('')}</div>`}

