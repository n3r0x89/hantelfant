/* ---------- Supersätze ---------- */
function ssInfo(A){const g={},order=[];A.exercises.forEach((e,i)=>{if(e.ss){if(!g[e.ss]){g[e.ss]=[];order.push(e.ss)}g[e.ss].push(i)}});for(const k in g)if(g[k].length<2)delete g[k];return{g,letter:id=>String.fromCharCode(65+order.filter(k=>g[k]).indexOf(id))}}

/* ---------- Scheibenrechner & Aufwärmsätze ---------- */
const PLATES=[[25,'#e2312b',1],[20,'#2c6be0',.95],[15,'#f0b400',.85],[10,'#16a05d',.75],[5,'#e8e8e8',.6],[2.5,'#222',.5],[1.25,'#9aa0a8',.42]];
let plate={kg:60,bar:20};
function platesFor(kg,bar){let side=(kg-bar)/2;const out=[];if(side<0)return{out,rest:kg-bar};for(const[p]of PLATES){while(side>=p-1e-9){out.push(p);side-=p}}return{out,rest:Math.round(side*2*100)/100}}
function plateRes(){const{out,rest}=platesFor(plate.kg,plate.bar);
  const bars=out.map(p=>{const[,c,h]=PLATES.find(x=>x[0]===p);return `<div title="${fmt(p)} kg" style="width:${p>=10?18:12}px;height:${h*120}px;background:${c};border-radius:4px;border:1px solid #0004"></div>`}).join('');
  return `<div class="card" style="margin-top:12px"><div class="sm mute">Pro Seite</div><div style="display:flex;align-items:center;gap:3px;height:140px;margin:8px 0"><div style="width:46px;height:12px;background:#9aa0a8;border-radius:3px"></div>${bars||'<span class="mute sm" style="margin-left:8px">keine Scheiben nötig</span>'}<div style="width:30px;height:12px;background:#9aa0a8;border-radius:0 3px 3px 0"></div></div>
  <b style="font-size:20px">${out.length?out.map(p=>fmt(p)).join(' + ')+' kg':'–'}</b>${rest>0?`<div class="sm" style="color:var(--yel)">${fmt(rest)} kg lassen sich nicht laden</div>`:''}${rest<0?'<div class="sm" style="color:var(--yel)">Leichter als die Stange</div>':''}</div>`}
function plateSheet(){return `${head('Scheibenrechner')}<div class="grid4" style="grid-template-columns:1fr 1fr"><label>Zielgewicht (kg)<input data-f="plkg" inputmode="decimal" value="${fmt(plate.kg)}"></label><label>Stange<select data-f="plbar">${[[20,'Langhantel 20 kg'],[15,'Damen-Stange 15 kg'],[10,'SZ / Kurz 10 kg'],[0,'Ohne (Plate-Loaded)']].map(([v,l])=>`<option value="${v}" ${plate.bar===v?'selected':''}>${l}</option>`).join('')}</select></label></div><div id="plRes">${plateRes()}</div>`}
function warmups(ae){const ex=EX(ae.exId),w=ae.sets.find(s=>s.t!=='W'&&num(s.kg)),top=w?num(w.kg):(suggest(ae)||{}).kg;if(!top)return 0;
  const bar=['Langhantel','Multipresse','Trap Bar'].includes(ex.e)?20:0,r=x=>Math.max(bar,Math.round(x/2.5)*2.5);
  const st=[[.4,8],[.6,5],[.8,3]].map(([p,n])=>[r(top*p),n]).filter(([k],i,a)=>k<top&&(!i||k!==a[i-1][0]));if(bar&&top>bar+10)st.unshift([bar,10]);
  ae.sets=ae.sets.filter(s=>!(s.t==='W'&&!s.done));ae.sets.unshift(...st.map(([k,n])=>({t:'W',kg:fmt(k),reps:String(n),sec:'',min:'',km:'',done:false})));return st.length}

/* ---------- Bildschirm anlassen ---------- */
let wl=null;
async function wakeSync(){try{if(on('wake')&&S.active&&!document.hidden){if(!wl&&navigator.wakeLock){wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>{wl=null})}}else if(wl){await wl.release();wl=null}}catch(e){}}
document.addEventListener('visibilitychange',wakeSync);

/* ---------- Backup ---------- */
function backupDue(){if(!on('backup')||!S.workouts.length||me)return false;const last=S.settings.lastBackup||Math.min(...S.workouts.map(w=>w.start));return Date.now()-last>30*DAY}
const blobToData=b=>new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(b)});
async function doBackup(withPhotos){const data={...S,active:null,settings:{...S.settings}};delete data.settings.aiKey;
  if(withPhotos){data.photos={};for(const c of CI())if(c.photo){try{const b=await idb.get(c.id);if(b)data.photos[c.id]=await blobToData(b)}catch(e){}}}
  const txt=JSON.stringify(data),name='hantelfant-backup-'+new Date().toLocaleDateString('sv')+(withPhotos?'-mit-fotos':'')+'.json',file=new File([txt],name,{type:'application/json'});
  S.settings.lastBackup=Date.now();save();
  try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'Hantelfant-Backup'});render();return}}catch(e){if(e&&e.name==='AbortError')return}
  try{const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=name;document.body.appendChild(a);a.click();a.remove();info('Backup gespeichert: '+name)}catch(e){}
  render()}
function backupSheet(){const n=CI().filter(c=>c.photo).length;return `${head('Backup')}<p class="sm mute" style="margin-top:0">Speichert alle Trainings, Routinen, Übungen und Einstellungen als Datei. Auf dem Handy öffnet sich das Teilen-Menü – dort z. B. „In Dateien sichern“ oder in die Cloud.</p>
  <button class="pri" style="width:100%" data-act="doBackup" data-p="0">Backup ohne Fotos</button>${n?`<button style="width:100%;margin-top:8px" data-act="doBackup" data-p="1">Backup mit ${n} Fortschrittsfotos (größer)</button>`:''}
  ${S.settings.lastBackup?`<p class="sm mute">Letztes Backup: ${new Date(S.settings.lastBackup).toLocaleDateString('de-DE')}</p>`:''}`}

/* ---------- Wochenrückblick als Bild ---------- */
const loadImg=src=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src});
async function recapCanvas(){const ws0=S.workouts.filter(w=>w.start>=weekStart());const last=!ws0.length;const a=last?weekStart()-7*DAY:weekStart(),b=a+7*DAY,ws=S.workouts.filter(w=>w.start>=a&&w.start<b);
  const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  const F=(s,w=700)=>`${w} ${s}px "Barlow Condensed", Barlow, system-ui, sans-serif`;
  x.fillStyle='#0d0f12';x.fillRect(0,0,W,H);x.fillStyle='#e2312b';x.fillRect(0,0,W,210);
  let fant=null;try{fant=await loadImg('img/hantelfant-btn.png');x.drawImage(fant,50,25,150,158)}catch(e){}
  x.fillStyle='#fff';x.font=F(68);x.fillText('Meine Trainingswoche',230,108);x.font=F(40,600);
  const d1=new Date(a),d2=new Date(b-DAY);x.fillText(`${d1.toLocaleDateString('de-DE',{day:'numeric',month:'long'})} – ${d2.toLocaleDateString('de-DE',{day:'numeric',month:'long',year:'numeric'})}`,232,165);
  const st=[[ws.length,'Trainings'],[dur(ws.reduce((s,w)=>s+w.end-w.start,0)),'Trainingszeit'],[vol(ws.reduce((s,w)=>s+wVol(w),0)),'Volumen'],[ws.reduce((s,w)=>s+wSets(w),0),'Sätze']];
  st.forEach(([v,l],i)=>{const bx=40+i*252;x.fillStyle='#171a1f';x.beginPath();x.roundRect(bx,240,232,150,22);x.fill();x.fillStyle='#fff';x.font=F(v.toString().length>6?50:64);x.fillText(String(v),bx+22,320);x.fillStyle='#9a9ea6';x.font=F(28,600);x.fillText(l,bx+22,365)});
  x.fillStyle='#171a1f';x.beginPath();x.roundRect(40,420,1000,620,26);x.fill();x.fillStyle='#fff';x.font=F(40);x.fillText('Trainierte Muskeln',75,480);
  const ms=muscleSets(ws),g=S.settings.sex==='w'?'w':'m';
  for(const[k,side]of[[0,'front'],[1,'back']]){const bd=BODY[g][side],h=520,w=h*bd.w/bd.h,X=k?560+(440-w)/2:80+(440-w)/2,Y=505;
    try{x.drawImage(await loadImg(`img/body/${g}-${side}-base.png`),X,Y,w,h);for(const[n,f]of bd.g){const l=lvOf(ms[n]||0);if(l){x.globalAlpha=OP[l];x.drawImage(await loadImg(`img/body/${g}-${side}-${f}.png`),X,Y,w,h);x.globalAlpha=1}}}catch(e){}}
  const cnt={};for(const w of ws)for(const e of w.exercises)cnt[e.exId]=(cnt[e.exId]||0)+e.sets.length;const top=Object.entries(cnt).sort((p,q)=>q[1]-p[1]).slice(0,3),prs=ws.reduce((s,w)=>s+(w.prs||[]).length,0);
  x.fillStyle='#fff';x.font=F(40);x.fillText('Top-Übungen',60,1105);x.font=F(34,600);
  top.forEach(([id,n],i)=>{x.fillStyle='#e2312b';x.fillText(`${i+1}.`,60,1160+i*50);x.fillStyle='#f1f1ee';x.fillText(`${EX(id).n} · ${n} Sätze`,105,1160+i*50)});
  if(prs){try{x.drawImage(await loadImg('img/ic/trophy.png'),800,1085,90,90)}catch(e){}x.fillStyle='#f0b400';x.font=F(60);x.fillText(String(prs),900,1150);x.font=F(28,600);x.fillText(prs===1?'Rekord':'Rekorde',900,1185)}
  x.fillStyle='#9a9ea6';x.font=F(30,600);x.textAlign='right';x.fillText('Hantelfant',W-84,H-30);x.textAlign='left';if(fant)x.drawImage(fant,W-76,H-66,38,40);
  return{c,last}}
let recapBlob=null,recapUrl=null;
async function openRecap(){openSheet(()=>`${head('Wochenrückblick')}<div class="empty">Bild wird erstellt …</div>`);
  try{await document.fonts?.ready}catch(e){}const{c,last}=await recapCanvas();recapBlob=await new Promise(r=>c.toBlob(r,'image/png'));if(recapUrl)URL.revokeObjectURL(recapUrl);recapUrl=URL.createObjectURL(recapBlob);
  sheets.pop();openSheet(()=>`${head(last?'Rückblick letzte Woche':'Wochenrückblick')}<img src="${recapUrl}" alt="Wochenrückblick" style="width:100%;border-radius:12px;display:block"><button class="pri" style="width:100%;margin-top:12px" data-act="shareRecap"><img class="ic" src="img/ic/share.png" alt="" style="width:22px;height:22px"> Teilen</button><button style="width:100%;margin-top:8px" data-act="saveRecap">Bild speichern</button>`)}
/* ---------- Nächste Routine vorschlagen ---------- */
const rBase=n=>String(n||'').replace(/ \(Deload\)$/,'');
function routineRank(){const rs=S.routines.filter(r=>r.items&&r.items.length);if(rs.length<2)return[];
  const now=Date.now(),rec=recovery(),ws=sorted();
  const lastOf=r=>ws.find(w=>w.routineId===r.id||(!w.routineId&&rBase(w.name)===r.name));
  // Reihenfolge: nach der zuletzt trainierten Routine kommt die nächste im selben Ordner
  const lastW=ws.find(w=>rs.some(r=>w.routineId===r.id||rBase(w.name)===r.name)),lastR=lastW&&rs.find(r=>lastW.routineId===r.id||rBase(lastW.name)===r.name);
  let nextId=null;if(lastR){const grp=rs.filter(r=>(r.folder||'')===(lastR.folder||''));if(grp.length>1)nextId=grp[(grp.indexOf(lastR)+1)%grp.length].id}
  return rs.map(r=>{const l=lastOf(r),days=l?(now-l.start)/DAY:null,mw={};
    for(const it of r.items){const m=EX(it.exId).m;if(!MUSCLES.includes(m)||m==='Ganzkörper'||m==='Cardio')continue;mw[m]=(mw[m]||0)+(+it.sets||3)}
    const tot=Object.values(mw).reduce((a,b)=>a+b,0)||1;let ready=0;const tired=[];
    for(const[m,w]of Object.entries(mw)){const x=rec[m],f=x?Math.max(0,1-x.left/x.need):1;ready+=f*w/tot;if(f<0.75)tired.push([m,x.left])}
    if(!Object.keys(mw).length)ready=1;
    const rot=r.id===nextId,score=ready*5+Math.min(days??10,10)*0.4+(rot?2.5:0)-(days!=null&&days<0.75?6:0);
    return{r,days,ready,tired:tired.sort((a,b)=>b[1]-a[1]),rot,score,mus:Object.keys(mw).sort((a,b)=>mw[b]-mw[a])}}).sort((a,b)=>b.score-a.score)}
const agoTxt=d=>{if(d==null)return 'noch nie trainiert';const t=new Date(Date.now()-d*DAY),c=Math.round((new Date(new Date().toDateString())-new Date(t.toDateString()))/DAY);return c<=0?'heute schon trainiert':c===1?'zuletzt gestern':`zuletzt vor ${c} Tagen`};
function nextWhy(x){const p=[];if(x.rot)p.push('nächste in deiner Reihenfolge');
  if(x.tired.length)p.push(`${x.tired.slice(0,2).map(([m,h])=>`${m} noch ${Math.ceil(h)} h`).join(', ')}`);else p.push(`${x.mus.slice(0,3).join(', ')} erholt`);
  p.push(agoTxt(x.days));return p.join(' · ')}
function nextCard(){if(S.active)return '';const L=routineRank();if(!L.length)return '';
  const P=on('plan')?WPL():null,rid=P&&planRid(todayWd());if(rid){const t0=new Date(new Date().toDateString()).getTime();if(!S.workouts.some(w=>w.start>=t0&&w.routineId===rid))return ''}
  const x=L[0];return `<div class="card" style="margin-bottom:12px;border:1px solid var(--line)"><div class="row"><img class="ic" src="img/ic/calendar.png" alt="" style="width:42px;height:42px"><div class="grow"><div class="sm mute">Vorschlag für heute</div><b style="font-size:18px">${esc(x.r.name)}</b><div class="sm mute">${esc(nextWhy(x))}</div></div><button class="pri" data-act="startRoutine" data-id="${x.r.id}">Start</button></div>
  <button class="ghost sm" style="width:100%;margin-top:8px" data-act="nextAll">Alle Routinen vergleichen</button></div>`}
function nextSheet(){const L=routineRank();return `${head('Welche Routine als Nächstes?')}<div class="sm mute" style="margin-bottom:10px">Bewertet nach Erholung der Muskeln, Reihenfolge im Ordner und wie lange die Routine her ist.</div>
  <div class="list">${L.map((x,i)=>`<div class="it" data-act="startRoutine" data-id="${x.r.id}"><b style="width:22px;color:${i?'var(--mute)':'var(--red)'}">${i+1}.</b><div class="grow">${esc(x.r.name)}<small>${esc(nextWhy(x))}</small><div style="background:var(--card2);border-radius:4px;height:6px;margin-top:5px"><div style="width:${Math.round(x.ready*100)}%;height:6px;border-radius:4px;background:${x.ready>=.9?'var(--grn)':x.ready>=.6?'var(--yel)':'var(--red)'}"></div></div></div><span class="mute">›</span></div>`).join('')}</div>
  <div class="sm mute" style="margin-top:8px">Balken = wie erholt die Muskeln dieser Routine sind.</div>`}
/* ---------- Bilder offline ---------- */
const IMGC='hantelfant-img';
function offlineList(){const u=new Set();
  for(const id of IMG)u.add(`img/${id}-t.jpg`);
  for(const id of ANIM){u.add(`img/anim/${id}-a.jpg`);u.add(`img/anim/${id}-b.jpg`)}
  for(const g of Object.keys(BODY))for(const side of ['front','back']){u.add(`img/body/${g}-${side}-base.png`);for(const[,f]of BODY[g][side].g)u.add(`img/body/${g}-${side}-${f}.png`)}
  for(const b of BADGES)u.add(`img/badge/${b}.png`);
  const src=SRC_TXT;for(const m of src.matchAll(/img\/[a-z0-9_\/-]+\.(?:png|jpg)/g))u.add(m[0]);
  return[...u]}
let SRC_TXT='';async function loadSrc(){if(SRC_TXT)return;try{SRC_TXT=(await Promise.all([...document.scripts].filter(x=>x.src).map(x=>fetch(x.src).then(r=>r.text()).catch(()=>'')))).join('')+document.documentElement.innerHTML}catch(e){}}
let offSt={busy:false,have:null,total:0,err:0};
async function offlineCount(){if(!('caches'in window))return;await loadSrc();const l=offlineList();offSt.total=l.length;try{const c=await caches.open(IMGC),k=new Set((await c.keys()).map(r=>new URL(r.url).pathname.replace(/^.*?\/img\//,'img/')));offSt.have=l.filter(x=>k.has(x)).length}catch(e){offSt.have=0}}
async function offlineLoad(){if(offSt.busy||!('caches'in window))return;await loadSrc();offSt.busy=true;offSt.err=0;const c=await caches.open(IMGC),l=offlineList();offSt.total=l.length;
  const have=new Set((await c.keys()).map(r=>new URL(r.url).pathname.replace(/^.*?\/img\//,'img/')));let todo=l.filter(x=>!have.has(x));offSt.have=l.length-todo.length;drawOff();
  const work=async()=>{while(todo.length){const u=todo.shift();try{const r=await fetch(u,{cache:'no-cache'});if(r.ok){await c.put(new URL(u,location.href).href,r);offSt.have++}else offSt.err++}catch(e){offSt.err++}if(offSt.have%15===0)drawOff()}};
  await Promise.all([1,2,3,4,5,6].map(work));offSt.busy=false;drawOff();toast(offSt.err?`${offSt.err} Bilder konnten nicht geladen werden – später nochmal versuchen`:'Alle Bilder sind jetzt offline gespeichert')}
function offCard(){const p=offSt.have==null?null:offSt.total?Math.round(offSt.have/offSt.total*100):0,done=p===100;
  return `<div class="card" id="offCard"><div class="row"><img class="ic" src="img/ic/backup.png" alt="" style="width:36px;height:36px"><div class="grow"><b>Bilder offline</b><div class="sm mute">${p==null?'Wird geprüft …':done?'Alle Übungsbilder sind gespeichert – auch ohne Netz im Studio verfügbar.':`${offSt.have} von ${offSt.total} gespeichert (${p} %)`}</div></div>${done?'':`<button ${offSt.busy?'disabled':''} data-act="offLoad">${offSt.busy?'Lädt …':'Speichern'}</button>`}</div>
  ${offSt.busy||(p!=null&&!done)?`<div style="background:var(--card2);border-radius:4px;height:8px;margin-top:10px"><div style="width:${p||0}%;height:8px;border-radius:4px;background:var(--red)"></div></div>`:''}</div>`}
function drawOff(){const el=document.getElementById('offCard');if(el)el.outerHTML=offCard()}

/* ---------- Startseite anpassen ---------- */
const HOMEC=[['next','Vorschlag: nächste Routine'],['mr','Monatsrückblick'],['plan','Wochenplan'],['backup','Backup-Erinnerung'],['ci','Check-in-Erinnerung'],['stats','Zahlen dieser Woche'],['body','Muskelkarte & Erholung'],['tip','Trainingstipp'],['recap','Wochenrückblick teilen'],['last','Letztes Training']];
function homeOrder(){const h=S.settings.home||{},o=(h.order||[]).filter(k=>HOMEC.some(c=>c[0]===k));for(const[k]of HOMEC)if(!o.includes(k))o.splice(HOMEC.findIndex(c=>c[0]===k),0,k);return o}
const homeOn=k=>!((S.settings.home||{}).off||{})[k];
function homeSheet(){const o=homeOrder();return `${head('Startseite anpassen')}<div class="sm mute" style="margin-bottom:10px">Haken = anzeigen. Mit den Pfeilen änderst du die Reihenfolge. „Training starten“ bleibt immer oben.</div>
  <div class="list">${o.map((k,i)=>`<div class="it"><label class="row grow" style="gap:10px"><input type="checkbox" data-f="homeOn" data-k="${k}" ${homeOn(k)?'checked':''} style="width:22px;min-height:22px">${HOMEC.find(c=>c[0]===k)[1]}</label><button class="ghost" data-act="homeMv" data-k="${k}" data-d="-1" ${i?'':'disabled'} aria-label="Nach oben">↑</button><button class="ghost" data-act="homeMv" data-k="${k}" data-d="1" ${i<o.length-1?'':'disabled'} aria-label="Nach unten">↓</button></div>`).join('')}</div>
  <button style="width:100%;margin-top:12px" data-act="homeReset">Standard wiederherstellen</button>`}

/* ---------- Routine aus Tipps anpassen ---------- */
const inRoutines=id=>S.routines.filter(r=>r.items.some(i=>i.exId===id));
function variantsOf(id){const ex=EX(id),f=famOf(ex);let l=ALL().filter(x=>x.id!==id&&avail(x)&&(f?famOf(x)===f:x.m===ex.m&&x.ty===ex.ty));if(l.length<3)l=l.concat(ALL().filter(x=>x.id!==id&&avail(x)&&x.m===ex.m&&x.ty===ex.ty&&!l.includes(x)));return l.slice(0,12)}
function swapSheet(id){const rs=inRoutines(id);return `${head('Variante tauschen')}<div class="sm mute" style="margin-bottom:10px">Ersetzt <b>${esc(EX(id).n)}</b> in ${rs.length===1?'der Routine „'+esc(rs[0].name)+'“':rs.length+' Routinen'}. Sätze und Wiederholungsziel bleiben gleich.</div>
  <div class="list">${variantsOf(id).map(x=>`<div class="it" data-act="swapDo" data-id="${id}" data-n="${x.id}">${thumb(x)}<div class="grow">${esc(x.n)}<small>${esc(x.m)} · ${esc(x.e)}</small></div><span class="mute">›</span></div>`).join('')||'<div class="empty">Keine passende Variante in deinem Studio.</div>'}</div>`}
function addRSheet(id){return `${head('Zu Routine hinzufügen')}<div class="sm mute" style="margin-bottom:10px"><b>${esc(EX(id).n)}</b> wird ans Ende der Routine gesetzt (3 Sätze).</div>
  <div class="list">${S.routines.map(r=>`<div class="it" data-act="addRDo" data-id="${id}" data-r="${r.id}"><div class="grow">${esc(r.name)}<small>${r.items.length} Übungen${r.items.some(i=>i.exId===id)?' · schon enthalten':''}</small></div><span class="mute">+</span></div>`).join('')}</div>`}
const sugRow=x=>`<div class="row" style="gap:6px">${exRow(x,'exInfo').replace('class="it ','class="it grow ')}${S.routines.length?`<button class="ghost sm" data-act="addR" data-id="${x.id}" style="white-space:nowrap">+ Routine</button>`:''}</div>`;
/* ---------- Monatsrückblick ---------- */
const MNAME=k=>{const[y,m]=k.split('-').map(Number);return new Date(y,m-1,1).toLocaleDateString('de-DE',{month:'long',year:'numeric'})};
const mKey=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')};
const mRange=k=>{const[y,m]=k.split('-').map(Number);return[new Date(y,m-1,1).getTime(),new Date(y,m,1).getTime()]};
const mPrev=k=>{const[y,m]=k.split('-').map(Number);return mKey(new Date(y,m-2,1).getTime())};
const mNext=k=>{const[y,m]=k.split('-').map(Number);return mKey(new Date(y,m,1).getTime())};
function mStats(k){const[a,b]=mRange(k),ws=S.workouts.filter(w=>w.start>=a&&w.start<b);
  return{ws,n:ws.length,t:ws.reduce((s,w)=>s+(w.end-w.start),0),v:ws.reduce((s,w)=>s+wVol(w),0),sets:ws.reduce((s,w)=>s+wSets(w),0),prs:ws.reduce((s,w)=>s+(w.prs||[]).length,0),wk:(b-a)/(7*DAY)}}
function monthReview(k){const M=mStats(k),P=mStats(mPrev(k)),ws=M.ws,tips=[];
  const ms=muscleSets(ws),MAJ=['Brust','Rücken','Schultern','Quadrizeps','Beinbeuger','Gesäß','Bizeps','Trizeps','Bauch'];
  const perWk=M.n/M.wk;
  // Fortschritt je Übung: bestes geschätztes 1RM erste vs. letzte Einheit im Monat
  const hist={};for(const w of ws.slice().sort((x,y)=>x.start-y.start))for(const e of w.exercises){const best=Math.max(0,...e.sets.filter(s=>s.t!=='W'&&s.kg&&s.reps).map(s=>e1(s.kg,s.reps)));if(best)(hist[e.exId]=hist[e.exId]||[]).push(best)}
  const prog=[],stuck=[];for(const[id,h]of Object.entries(hist)){if(h.length<2)continue;const d=(h[h.length-1]-h[0])/h[0];if(d>0.015)prog.push([id,d]);else if(h.length>=3&&d<=0.005)stuck.push(id)}
  prog.sort((x,y)=>y[1]-x[1]);
  // RIR
  const rirs=ws.flatMap(w=>w.exercises.flatMap(e=>e.sets.filter(s=>s.t!=='W'&&s.rir!=null&&s.rir!=='').map(s=>+s.rir)));
  // Tipps
  if(M.n&&perWk<2)tips.push(['Regelmäßiger trainieren',`Im Schnitt ${fmt(perWk,1)} Trainings pro Woche. Mit 2–3 festen Tagen (z. B. Mo/Mi/Fr) kommst du deutlich schneller voran.`]);
  const low=MAJ.filter(m=>(ms[m]||0)/M.wk<4);
  if(M.n>=4&&low.length)tips.push(['Zu wenig trainiert',`${low.slice(0,4).join(', ')} hatten weniger als 4 Sätze pro Woche. Für Muskelaufbau sind etwa 10 Sätze pro Woche und Muskel ein guter Richtwert.`,low.slice(0,2)]);
  const push=(ms.Brust||0)+(ms.Schultern||0)*.5,pull=ms['Rücken']||0;
  if(M.n>=4&&push>pull*1.6&&push>10)tips.push(['Zu wenig Rückentraining',`Auf ${fmt(push,0)} Drück-Sätze kamen nur ${fmt(pull,0)} Rücken-Sätze. Ein ausgeglichenes Verhältnis schont die Schultern.`,['Rücken']]);
  if(tips.some(t=>t[0]==='Zu wenig Rückentraining')){const t=tips.find(t=>t[0]==='Zu wenig trainiert');if(t)t[2]=t[2].filter(m=>m!=='Rücken').concat(low.filter(m=>m!=='Rücken'&&!t[2].includes(m))).slice(0,2)}
  if(stuck.length)tips.push(['Keine Steigerung',`${stuck.slice(0,3).map(id=>EX(id).n).join(', ')}: seit mehreren Einheiten kein Fortschritt. Probier einen anderen Wiederholungsbereich, eine Variante oder eine leichte Woche (Deload).`,null,stuck.slice(0,3)]);
  if(rirs.length>=15){const f=rirs.filter(r=>r===0).length/rirs.length,e=rirs.filter(r=>r>=3).length/rirs.length;
    if(f>.4)tips.push(['Oft bis zum Versagen',`${Math.round(f*100)} % deiner Sätze mit RIR 0. Lass öfter 1–2 Wiederholungen im Tank – das erholt sich besser und bringt genauso viel.`]);
    else if(e>.5)tips.push(['Da geht noch mehr',`Bei ${Math.round(e*100)} % deiner Sätze wären noch 3+ Wiederholungen gegangen. Erhöh das Gewicht ruhig etwas.`])}
  const avgT=M.n?M.t/M.n:0;if(avgT>100*60000)tips.push(['Lange Einheiten',`Ein Training dauerte im Schnitt ${dur(avgT)}. Kürzere Pausen oder Supersätze halten die Einheit unter 75 Minuten.`]);
  if(M.n&&!tips.length)tips.push(['Starker Monat','Dein Training ist ausgewogen und du machst Fortschritte – weiter so! Wenn du neue Reize willst, tausch 1–2 Übungen gegen Varianten.']);
  // Körpergewicht
  const[a,b]=mRange(k),mw=(S.measures||[]).filter(x=>x.kg&&x.t>=a&&x.t<b).sort((x,y)=>x.t-y.t);const kgD=mw.length>=2?mw[mw.length-1].kg-mw[0].kg:null;
  return{M,P,ms,MAJ,prog,stuck,tips,perWk,kgD}}
const cmp=(a,b,f=x=>x)=>{if(!b)return '';const d=Math.round((a-b)/b*100);return `<span class="sm" style="color:${d>=0?'var(--grn,#3cb46e)':'var(--mute)'}">${d>=0?'▲':'▼'} ${Math.abs(d)} %</span>`};
function mrSheet(k){const R=monthReview(k),{M,P}=R,used=new Set(S.workouts.flatMap(w=>w.exercises.map(e=>e.exId)));
  const first=S.workouts.length?mKey(Math.min(...S.workouts.map(w=>w.start))):k,canPrev=k>first,canNext=k<mKey(Date.now());
  const mx=Math.max(1,...R.MAJ.map(m=>R.ms[m]||0));
  const cnt={};for(const w of M.ws)for(const e of w.exercises)cnt[e.exId]=(cnt[e.exId]||0)+e.sets.length;const top=Object.entries(cnt).sort((p,q)=>q[1]-p[1]).slice(0,5);
  return `${head('Monatsrückblick')}
  <div class="row" style="margin-bottom:10px"><button class="ghost" data-act="mrGo" data-k="${mPrev(k)}" ${canPrev?'':'disabled style="visibility:hidden"'}>‹</button><b class="grow" style="text-align:center;font-size:20px">${MNAME(k)}</b><button class="ghost" data-act="mrGo" data-k="${mNext(k)}" ${canNext?'':'disabled style="visibility:hidden"'}>›</button></div>
  ${!M.n?'<div class="empty">In diesem Monat gab es kein Training.</div>':`
  <div class="stats"><div class="stat"><b>${M.n}</b><span>Trainings ${cmp(M.n,P.n)}</span></div><div class="stat"><b>${M.sets}</b><span>Sätze ${cmp(M.sets,P.sets)}</span></div><div class="stat"><b>${M.prs}</b><span>Rekorde</span></div></div>
  <div class="stats" style="margin-top:8px"><div class="stat"><b>${vol(M.v)}</b><span>Volumen ${cmp(M.v,P.v)}</span></div><div class="stat"><b>${fmt(M.t/36e5,1)} h</b><span>Zeit ${cmp(M.t,P.t)}</span></div><div class="stat"><b>${fmt(R.perWk,1)}</b><span>pro Woche</span></div></div>
  ${R.kgD!=null?`<div class="sm mute" style="margin:8px 2px">Körpergewicht ${R.kgD>0?'+':''}${fmt(R.kgD,1)} kg im Monat</div>`:''}
  <div class="sec">Sätze pro Muskelgruppe</div><div class="card">${R.MAJ.map(m=>{const n=R.ms[m]||0;return `<div class="row" style="gap:8px;margin:3px 0"><span class="sm" style="width:92px">${m}</span><div class="grow" style="background:var(--card2);border-radius:4px;height:10px"><div style="width:${Math.max(n/mx*100,n?0:4)}%;height:10px;border-radius:4px;background:${n/M.wk<4?'var(--yel)':'var(--red)'}"></div></div><span class="sm mute" style="width:34px;text-align:right">${fmt(n,0)}</span></div>`}).join('')}<div class="sm mute" style="margin-top:6px">Gelb = weniger als 4 Sätze pro Woche</div></div>
  ${R.prog.length?`<div class="sec">Größte Fortschritte</div><div class="card">${R.prog.slice(0,5).map(([id,d])=>`<div class="row" style="margin:4px 0"><span class="grow">${esc(EX(id).n)}</span><b style="color:var(--grn,#3cb46e)">+${Math.round(d*100)} %</b></div>`).join('')}<div class="sm mute" style="margin-top:4px">Geschätztes Maximalgewicht, erste vs. letzte Einheit im Monat</div></div>`:''}
  <div class="sec">Meiste Sätze</div><div class="card">${top.map(([id,n],i)=>`<div class="row" style="margin:4px 0"><b style="color:var(--red);width:22px">${i+1}.</b><span class="grow">${esc(EX(id).n)}</span><span class="mute sm">${n} Sätze</span></div>`).join('')}</div>`}
  ${R.tips.length?`<div class="sec">Das kannst du verbessern</div>${R.tips.map(([t,d,mus,ids])=>{const ex=(mus||[]).flatMap(m=>ALL().filter(x=>x.m===m&&avail(x)&&x.ty==='w').sort((a,b)=>used.has(b.id)-used.has(a.id)).slice(0,2));
    return `<div class="card" style="border-left:4px solid var(--yel)"><b>${esc(t)}</b><div class="sm" style="margin-top:4px">${esc(d)}</div>${ex.length?`<div class="list" style="margin-top:8px">${ex.map(sugRow).join('')}</div>`:''}${(ids||[]).map(id=>`<div class="row" style="gap:8px;margin-top:8px"><span class="grow sm"><b>${esc(EX(id).n)}</b></span>${inRoutines(id).length?`<button class="sm" data-act="swapR" data-id="${id}">Variante tauschen</button>`:''}</div>`).join('')}</div>`}).join('')}`:''}`}
let mrK=null;
function openMR(k){mrK=k||mPrev(mKey(Date.now()));const pk=mPrev(mKey(Date.now()));if(mrK===pk){S.settings.mrSeen=pk;save()}openSheet(()=>mrSheet(mrK))}
function mrCard(){const pk=mPrev(mKey(Date.now()));if(new Date().getDate()>10||S.settings.mrSeen===pk)return '';const n=mStats(pk).n;if(!n)return '';
  return `<div class="card due" data-act="openMR" style="cursor:pointer"><img class="ic" src="img/ic/trophy.png" alt="" style="width:40px;height:40px"><div class="grow"><b>Dein ${MNAME(pk).split(' ')[0]}-Rückblick ist da</b><div class="sm mute">${n} Trainings – sieh dir an, was gut lief und was du verbessern kannst</div></div><span class="mute">›</span></div>`}
/* ---------- Sheets ---------- */
let sheets=[];
function openSheet(fn){sheets.push(fn);drawSheet()}
function closeSheet(){sheets.pop();drawSheet();if(!sheets.length)render()}
function drawSheet(){const el=$('#sheet');if(!sheets.length){el.hidden=true;return}$('#sheetCard').innerHTML=sheets.at(-1)();el.hidden=false;hydratePhotos()}
let askCb=null;
function ask(msg,ok,cb){askCb=cb;openSheet(()=>`<h3 style="margin:6px 0 16px">${esc(msg)}</h3><div class="row"><button class="grow" data-act="closeSheet">Abbrechen</button><button class="grow pri" data-act="askOk">${esc(ok)}</button></div>`)}
const head=(t,extra='')=>`<div class="sh-head"><h2>${esc(t)}</h2>${extra}<button class="ghost" data-act="closeSheet" aria-label="Schließen">✕</button></div>`;

