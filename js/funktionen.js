/* ---------- Dashboard, Statistiken, Kalender, Messungen ---------- */
let wkMetric='dur',statRange=30;
const DAY=864e5,mondayOf=t=>{const d=new Date(t);return new Date(d.getFullYear(),d.getMonth(),d.getDate()-((d.getDay()+6)%7)).getTime()};
const wReps=w=>w.exercises.reduce((a,e)=>a+e.sets.reduce((b,s)=>b+(s.t==='W'?0:(s.reps||0)),0),0);
function weekBars(){const W=7*DAY,m0=weekStart(),n=12,f={dur:w=>(w.end-w.start)/36e5,vol:wVol,reps:wReps}[wkMetric];
  const v=[...Array(n)].map((_,k)=>{const a=m0-(n-1-k)*W;return S.workouts.filter(w=>w.start>=a&&w.start<a+W).reduce((s,w)=>s+f(w),0)}),mx=Math.max(1e-9,...v);
  const mi=v.indexOf(mx),lab=x=>wkMetric==='dur'?fmt(x,1)+' h':wkMetric==='vol'?vol(x):fmt(x,0);
  return `<div class="wbars">${v.map((x,k)=>{const d=new Date(m0-(n-1-k)*W);return `<div class="${x?'':'z'} ${k===n-1?'cur':''}" style="height:${x/mx*100}%">${(k===n-1||k===mi)&&x?`<i>${lab(x)}</i>`:''}<span>${k%3===2||k===n-1?d.getDate()+'.'+(d.getMonth()+1)+'.':''}</span></div>`}).join('')}</div>`}
function streakInfo(){const ws=S.workouts;if(!ws.length)return{weeks:0,rest:0};const W=7*DAY;let m=weekStart(),weeks=0;
  if(!ws.some(w=>w.start>=m))m-=W;while(ws.some(w=>w.start>=m&&w.start<m+W)){weeks++;m-=W}
  const last=Math.max(...ws.map(w=>w.end||w.start)),d=new Date();const rest=Math.max(0,Math.floor((new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime()-new Date(new Date(last).toDateString()).getTime())/DAY));
  return{weeks,rest}}
function calSheet(){const si=streakInfo(),ws=sorted(),now=new Date();const first=ws.length?new Date(ws.at(-1).start):now;
  let html=`${head('Kalender')}<div class="stats" style="grid-template-columns:1fr 1fr"><div class="stat"><b><img class="ic" src="img/ic/flame.png" alt="" style="width:24px;height:24px"> ${si.weeks} Wo.</b><span>Serie (Wochen mit Training)</span></div><div class="stat"><b><img class="ic" src="img/ic/moon.png" alt="" style="width:24px;height:24px"> ${si.rest}</b><span>Ruhetage seit letztem Training</span></div></div>`;
  let y=now.getFullYear(),mo=now.getMonth();
  for(let k=0;k<12;k++){const start=new Date(y,mo,1);if(start<new Date(first.getFullYear(),first.getMonth(),1)&&k>0)break;
    const days=new Date(y,mo+1,0).getDate(),off=(start.getDay()+6)%7,cnt=ws.filter(w=>{const d=new Date(w.start);return d.getFullYear()===y&&d.getMonth()===mo}).length;
    html+=`<div class="row" style="margin:16px 0 8px"><b class="grow">${start.toLocaleDateString('de-DE',{month:'long',year:'numeric'})}</b><span class="mute sm">${cnt} Training${cnt===1?'':'s'}</span></div><div class="cal">${['Mo','Di','Mi','Do','Fr','Sa','So'].map(x=>`<b>${x}</b>`).join('')}${'<span></span>'.repeat(off)}`;
    for(let d=1;d<=days;d++){const a=new Date(y,mo,d).getTime(),w=ws.find(w=>w.start>=a&&w.start<a+DAY),td=a===new Date(now.getFullYear(),now.getMonth(),now.getDate()).getTime();
      html+=`<div class="${w?'on':''} ${td?'today':''}" ${w?`data-act="wDetail" data-id="${w.id}"`:''}>${d}</div>`}
    html+='</div>';mo--;if(mo<0){mo=11;y--}}
  return html}
const GROUP={Brust:['Brust'],Rücken:['Rücken','Unterer Rücken','Nacken'],Schultern:['Schultern'],Arme:['Bizeps','Trizeps','Unterarme'],Beine:['Quadrizeps','Beinbeuger','Gesäß','Waden','Adduktoren','Abduktoren'],Bauch:['Bauch']};
function groupSets(ws){const ms=muscleSets(ws),r={};for(const[g,l]of Object.entries(GROUP))r[g]=l.reduce((a,m)=>a+(ms[m]||0),0);return r}
function radar(cur,prev){const ax=Object.keys(GROUP),n=ax.length,R=110,cx=170,cy=140,mx=Math.max(1,...ax.map(a=>Math.max(cur[a],prev[a])));
  const pt=(i,v)=>{const ang=-Math.PI/2+i*2*Math.PI/n;return [cx+Math.cos(ang)*R*v,cy+Math.sin(ang)*R*v]};
  const poly=o=>ax.map((a,i)=>pt(i,o[a]/mx).map(x=>x.toFixed(1)).join(',')).join(' ');
  return `<svg viewBox="0 0 340 280" role="img" aria-label="Muskelverteilung">${[.25,.5,.75,1].map(s=>`<polygon points="${ax.map((a,i)=>pt(i,s).join(',')).join(' ')}" fill="none" stroke="var(--line)"/>`).join('')}
  ${ax.map((a,i)=>{const[x,y]=pt(i,1),[lx,ly]=pt(i,1.18);return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="var(--line)"/><text x="${lx}" y="${ly+4}" text-anchor="middle" font-size="12" fill="var(--mute)">${a}</text>`}).join('')}
  <polygon points="${poly(prev)}" fill="none" stroke="var(--mute)" stroke-dasharray="4 3" stroke-width="1.5"/><polygon points="${poly(cur)}" fill="color-mix(in srgb,var(--red) 35%,transparent)" stroke="var(--red)" stroke-width="2"/></svg>`}
function statsSheet(){const now=Date.now(),R=statRange*DAY,cur=S.workouts.filter(w=>w.start>now-R),prev=S.workouts.filter(w=>w.start>now-2*R&&w.start<=now-R);
  const ms=muscleSets(cur),rows=MUSCLES.filter(m=>!['Ganzkörper','Cardio','Sonstiges'].includes(m)).map(m=>[m,ms[m]||0]).sort((a,b)=>b[1]-a[1]),mx=Math.max(1,...rows.map(r=>r[1]));
  const cnt={};for(const w of cur)for(const e of w.exercises)cnt[e.exId]=(cnt[e.exId]||0)+1;const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,10);
  const d7=[...Array(7)].map((_,k)=>{const a=new Date(new Date().toDateString()).getTime()-(6-k)*DAY;return{a,n:S.workouts.filter(w=>w.start>=a&&w.start<a+DAY).length}});
  const ms7=muscleSets(S.workouts.filter(w=>w.start>=d7[0].a));
  return `${head('Statistiken')}
  <div class="card"><b>Körpergrafik der letzten 7 Tage</b><div class="row" style="justify-content:space-between;margin:10px 0">${d7.map(d=>`<div style="text-align:center;font-size:11px" class="mute">${new Date(d.a).toLocaleDateString('de-DE',{weekday:'short'}).slice(0,2)}<div style="width:30px;height:30px;border-radius:50%;display:grid;place-items:center;margin-top:3px;font-size:13px;${d.n?'background:var(--red);color:#fff;font-weight:700':'background:var(--card2)'}">${new Date(d.a).getDate()}</div></div>`).join('')}</div>
  <div class="body">${bodyImg('front',ms7,'Vorne')}${bodyImg('back',ms7,'Hinten')}</div></div>
  <div class="seg">${[7,30,90].map(d=>`<button class="${statRange===d?'on':''}" data-act="statRange" data-d="${d}">${d} Tage</button>`).join('')}</div>
  <div class="stats"><div class="stat"><b>${cur.length}</b><span>Trainings (vorher ${prev.length})</span></div><div class="stat"><b>${vol(cur.reduce((a,w)=>a+wVol(w),0))}</b><span>Volumen</span></div><div class="stat"><b>${cur.reduce((a,w)=>a+wSets(w),0)}</b><span>Sätze</span></div></div>
  <div class="card radar" style="margin-top:12px"><b>Muskelverteilung</b><div class="sm mute">Rot: letzte ${statRange} Tage · gestrichelt: die ${statRange} Tage davor</div>${radar(groupSets(cur),groupSets(prev))}</div>
  <div class="card"><b>Sätze pro Muskelgruppe</b><div class="sm mute" style="margin-bottom:6px">Mitarbeitende Muskeln zählen halb</div>${rows.map(([m,v])=>`<div class="hbar"><span>${esc(m)}</span><div class="t"><i style="width:${v/mx*100}%"></i></div><em>${Math.round(v)}</em></div>`).join('')}</div>
  <div class="card"><b>Hauptübungen</b><div class="list">${top.map(([id,n])=>`<div class="it" data-act="exInfo" data-id="${id}">${thumb(EX(id))}<div class="grow">${esc(EX(id).n)}<small>${n}× trainiert</small></div></div>`).join('')||'<div class="empty">Noch keine Trainings in diesem Zeitraum.</div>'}</div></div>
  <button style="width:100%" data-act="monthReport"><img class="ic" src="img/ic/calendar.png" alt="" style="width:20px;height:20px"> Monatsbericht ansehen</button>`}
let repMonth=null;
function monthSheet(){const now=new Date();if(!repMonth)repMonth=[now.getFullYear(),now.getMonth()];const[y,m]=repMonth;
  const inM=(yy,mm)=>S.workouts.filter(w=>{const d=new Date(w.start);return d.getFullYear()===yy&&d.getMonth()===mm});
  const cur=inM(y,m),pm=m?[y,m-1]:[y-1,11],prev=inM(...pm);
  const st=ws=>({n:ws.length,d:ws.reduce((a,w)=>a+w.end-w.start,0),v:ws.reduce((a,w)=>a+wVol(w),0),s:ws.reduce((a,w)=>a+wSets(w),0),pr:ws.reduce((a,w)=>a+(w.prs||[]).length,0)});
  const a=st(cur),b=st(prev),diff=(x,y2,f)=>{const d=x-y2;return `<span class="sm" style="color:${d>=0?'var(--grn)':'var(--red)'}">${d>=0?'↑':'↓'} ${f(Math.abs(d))}</span>`};
  const months=[...Array(12)].map((_,k)=>{let yy=y,mm=m-11+k;while(mm<0){mm+=12;yy--}return{l:new Date(yy,mm,1).toLocaleDateString('de-DE',{month:'narrow'}),n:inM(yy,mm).length,cur:k===11}}),mx=Math.max(1,...months.map(x=>x.n));
  const cnt={};for(const w of cur)for(const e of w.exercises)cnt[e.exId]=(cnt[e.exId]||0)+e.sets.length;const top=Object.entries(cnt).sort((p,q)=>q[1]-p[1]).slice(0,5);
  return `${head('Monatsbericht')}<div class="row"><button data-act="repNav" data-d="-1" aria-label="Vormonat">‹</button><h2 class="grow" style="text-align:center">${new Date(y,m,1).toLocaleDateString('de-DE',{month:'long',year:'numeric'})}</h2><button data-act="repNav" data-d="1" aria-label="Nächster Monat">›</button></div>
  <div class="wbars" style="height:100px">${months.map(x=>`<div class="${x.n?'':'z'} ${x.cur?'cur':''}" style="height:${x.n/mx*100}%">${x.cur&&x.n?`<i>${x.n}</i>`:''}<span>${x.l}</span></div>`).join('')}</div>
  <div class="stats" style="grid-template-columns:1fr 1fr"><div class="stat"><b>${a.n}</b><span>Trainings ${diff(a.n,b.n,v=>v)}</span></div><div class="stat"><b>${dur(a.d)}</b><span>Dauer ${diff(a.d,b.d,dur)}</span></div>
  <div class="stat"><b>${vol(a.v)}</b><span>Volumen ${diff(a.v,b.v,vol)}</span></div><div class="stat"><b>${a.s}</b><span>Sätze ${diff(a.s,b.s,v=>v)}</span></div></div>
  ${a.pr?`<div class="card" style="margin-top:10px"><b class="pr"><img class="ic" src="img/ic/trophy.png" alt="" style="width:20px;height:20px"> ${a.pr} neue Rekorde</b></div>`:''}
  <div class="card" style="margin-top:10px"><b>Meiste Sätze</b><div class="list">${top.map(([id,n])=>`<div class="it" data-act="exInfo" data-id="${id}">${thumb(EX(id))}<div class="grow">${esc(EX(id).n)}<small>${n} Sätze</small></div></div>`).join('')||'<div class="empty">Kein Training in diesem Monat.</div>'}</div></div>`}
const MFIELDS=[['kg','Körpergewicht','kg'],['fat','Körperfett','%'],['waist','Bauchumfang','cm'],['chest','Brustumfang','cm'],['arm','Oberarm','cm'],['thigh','Oberschenkel','cm']];
let mField='kg';
function measSheet(){const ms=(S.measures||[]).slice().sort((a,b)=>b.t-a.t),pts=ms.filter(x=>x[mField]).map(x=>({t:x.t,v:x[mField]})).reverse(),f=MFIELDS.find(x=>x[0]===mField);
  return `${head('Messungen')}<div class="card"><b>Neue Messung</b><div class="grid4" style="grid-template-columns:repeat(3,minmax(0,1fr));margin-top:8px">${MFIELDS.map(([k,l,u])=>`<label>${l} (${u})<input id="m_${k}" inputmode="decimal"></label>`).join('')}</div><button class="pri" style="width:100%;margin-top:10px" data-act="saveMeas">Speichern</button></div>
  <div class="seg" style="flex-wrap:wrap">${MFIELDS.map(([k,l])=>`<button class="${k===mField?'on':''}" data-act="mField" data-k="${k}">${l}</button>`).join('')}</div>
  <div class="card chart">${pts.length?`<b>${f[1]}: ${fmt(pts.at(-1).v,1)} ${f[2]}</b>`:''}${chart(pts)}</div>
  <div class="list">${ms.map(x=>`<div class="it" style="cursor:default"><div class="grow">${dday(x.t)}<small>${MFIELDS.filter(([k])=>x[k]).map(([k,l,u])=>`${l} ${fmt(x[k],1)} ${u}`).join(' · ')}</small></div><button class="ghost danger" data-act="delMeas" data-id="${x.id}" aria-label="Löschen">✕</button></div>`).join('')}</div>`}

/* ---------- Fortschritt: wöchentlicher Check-in mit Foto ---------- */
const idb=(()=>{let dbp;const open=()=>dbp||(dbp=new Promise((res,rej)=>{const r=indexedDB.open('hantelfant',1);r.onupgradeneeded=()=>r.result.createObjectStore('photos');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}));
  const tx=(m,f)=>open().then(db=>new Promise((res,rej)=>{const t=db.transaction('photos',m),q=f(t.objectStore('photos'));t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error)}));
  return{put:(k,v)=>tx('readwrite',s=>s.put(v,k)),get:k=>tx('readonly',s=>s.get(k)),del:k=>tx('readwrite',s=>s.delete(k))}})();
const purl={};
function hydratePhotos(){document.querySelectorAll('img[data-photo]:not([src])').forEach(el=>{const id=el.dataset.photo;
  if(purl[id]){el.src=purl[id];return}idb.get(id).then(b=>{if(b){purl[id]=URL.createObjectURL(b);el.src=purl[id]}else el.replaceWith(Object.assign(document.createElement('div'),{className:'noimg',innerHTML:'<img class="ic" src="img/ic/camera.png" alt="" style="width:40px;height:40px">'}))}).catch(()=>{})})}
function compressImg(file){return new Promise((res,rej)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{const M=1000,s=Math.min(1,M/Math.max(im.width,im.height)),c=document.createElement('canvas');
  c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(b=>b?res(b):rej(),'image/jpeg',.82)};im.onerror=rej;im.src=u})}
const CI=()=>(S.checkins=S.checkins||[]);
function ciDue(){const day=+(S.settings.ciDay||1),now=new Date(),wd=(now.getDay()+6)%7+1;if(wd<day)return false;return !CI().some(c=>c.t>=weekStart())}
function lastKg(){const m=(S.measures||[]).filter(x=>x.kg).sort((a,b)=>b.t-a.t)[0];return m?m.kg:''}
let ciNew=null;
function ciSheet(){return `${head('Wöchentlicher Check-in')}<p class="sm mute" style="margin-top:0">Immer gleich fotografieren: gleiches Licht, gleiche Pose, gleicher Abstand – dann sieht man den Fortschritt am besten.</p>
  <label style="display:block;cursor:pointer"><input type="file" accept="image/*" data-f="ciFile" hidden><div class="ciprev" id="ciPrev">${ciNew&&ciNew.url?`<img src="${ciNew.url}" alt="Vorschau">`:'<img class="ic" src="img/ic/camera.png" alt="" style="width:56px;height:56px"><br>Foto aufnehmen<br>oder auswählen'}</div></label>
  <label class="lbl">Aktuelles Gewicht (kg)</label><input id="ciKg" inputmode="decimal" value="${esc(ciNew&&ciNew.kg!=null?ciNew.kg:fmt(lastKg(),1))}">
  <label class="lbl">Notiz (optional)</label><input id="ciNote" placeholder="z. B. morgens nüchtern" value="${esc(ciNew&&ciNew.note||'')}">
  <button class="pri" style="width:100%;margin-top:14px" data-act="saveCi">Check-in speichern</button>`}
let cmpA=null,cmpB=null;
function progressSheet(){const cs=CI().slice().sort((a,b)=>a.t-b.t),ph=cs.filter(c=>c.photo),pts=(S.measures||[]).filter(x=>x.kg).sort((a,b)=>a.t-b.t).map(x=>({t:x.t,v:x.kg}));
  const A=ph.find(c=>c.id===cmpA)||ph[0],B=ph.find(c=>c.id===cmpB)||ph.at(-1);
  const opt=sel=>ph.map(c=>`<option value="${c.id}" ${c.id===sel.id?'selected':''}>${dday(c.t)}${c.kg?' · '+fmt(c.kg,1)+' kg':''}</option>`).join('');
  let diff='';if(A&&B&&A!==B){const wk=Math.round((B.t-A.t)/(7*DAY)),d=(B.kg||0)-(A.kg||0);diff=`<div class="sm" style="text-align:center;margin-top:6px">${wk} Woche${wk===1?'':'n'} Unterschied${A.kg&&B.kg?` · <b style="color:${d<=0?'var(--grn)':'var(--yel)'}">${d>0?'+':''}${fmt(d,1)} kg</b>`:''}</div>`}
  return `${head('Fortschritt')}<button class="pri" style="width:100%" data-act="openCi"><img class="ic" src="img/ic/camera.png" alt="" style="width:20px;height:20px"> Neuer Check-in</button>
  ${ph.length>=2?`<div class="card" style="margin-top:12px"><b><img class="ic" src="img/ic/beforeafter.png" alt="" style="width:20px;height:20px"> Vorher / Nachher</b><div class="filters"><select data-f="cmpA">${opt(A)}</select><select data-f="cmpB">${opt(B)}</select></div>
    <div class="cmp"><div><img data-photo="${A.id}" alt="Vorher"></div><div><img data-photo="${B.id}" alt="Nachher"></div></div>${diff}</div>`:''}
  <div class="card chart" style="margin-top:12px">${pts.length?`<b>Gewicht: ${fmt(pts.at(-1).v,1)} kg</b>${pts.length>1?` <span class="sm mute">(${pts.at(-1).v-pts[0].v>0?'+':''}${fmt(pts.at(-1).v-pts[0].v,1)} kg seit ${new Date(pts[0].t).toLocaleDateString('de-DE')})</span>`:''}`:''}${chart(pts)}</div>
  <div class="sec">${cs.length} Check-ins</div>
  <div class="ci-grid">${cs.slice().reverse().map(c=>`<div class="ph" data-act="ciView" data-id="${c.id}">${c.photo?`<img data-photo="${c.id}" alt="">`:'<div class="noimg"><img class="ic" src="img/ic/scale.png" alt="" style="width:48px;height:48px"></div>'}<span>${new Date(c.t).toLocaleDateString('de-DE',{day:'2-digit',month:'2-digit',year:'2-digit'})}${c.kg?'<br>'+fmt(c.kg,1)+' kg':''}</span></div>`).join('')||'<div class="empty" style="grid-column:1/-1">Noch keine Check-ins. Mach jede Woche ein Foto und trag dein Gewicht ein.</div>'}</div>
  <p class="sm mute">Fotos bleiben nur auf diesem Handy und sind nicht im Backup enthalten.</p>`}
function ciView(c){return `${head(dday(c.t))}${c.photo?`<img class="ci-big" data-photo="${c.id}" alt="Fortschrittsfoto">`:''}<div class="stats" style="grid-template-columns:1fr;margin-top:10px"><div class="stat"><b>${c.kg?fmt(c.kg,1)+' kg':'–'}</b><span>${esc(c.note||'Gewicht')}</span></div></div>
  <button class="danger" style="width:100%;margin-top:10px" data-act="delCi" data-id="${c.id}">Check-in löschen</button>`}

/* ---------- Profil (Name, Größe, Gewicht, Alter) ---------- */
const PROF=()=>(S.profile=S.profile||{});
const GOALS={muskel:'Muskelaufbau',kraft:'Kraft',straffen:'Straffen & Form',abnehmen:'Abnehmen & Fitness'};
const LEVELS={neu:'Einsteiger',fort:'Fortgeschritten'};
const EQUIPS={gym:'Studio – alles da',mach:'Studio – lieber Maschinen & Kabel',db:'Zuhause mit Kurzhanteln',bw:'Ohne Geräte'};
function profForm(first){const p=PROF();return `${head(first?'Willkommen bei Hantelfant':'Mein Profil')}${first?'<div style="text-align:center;margin:-6px 0 6px"><img class="ic" src="img/ic/fant-cheer.png" alt="" style="width:90px;height:90px"></div>':''}
  ${first?'<p class="sm mute" style="margin-top:0">Ein paar Angaben helfen beim Erstellen deiner Trainingspläne. Alles ist freiwillig und bleibt nur auf deinem Handy.</p>':''}${first&&CLOUD_ON()?'<button style="width:100%;margin-bottom:6px" data-act="openAuth">Ich habe schon ein Konto – anmelden</button>':''}
  <label class="lbl">Name</label><input id="pf_name" value="${esc(p.name||'')}" placeholder="z. B. Tim">
  <div class="grid4" style="grid-template-columns:repeat(3,minmax(0,1fr));margin-top:8px"><label>Größe (cm)<input id="pf_height" inputmode="numeric" value="${esc(p.height||'')}"></label><label>Gewicht (kg)<input id="pf_weight" inputmode="decimal" value="${esc(p.weight?fmt(p.weight,1):'')}"></label><label>Alter<input id="pf_age" inputmode="numeric" value="${esc(p.age||'')}"></label></div>
  ${first&&!GYMS().length?'<label class="lbl">Dein Studio (optional)</label><input id="pf_gym" placeholder="z. B. Clever Fit Schrobenhausen">':''}
  <label class="lbl">Figur für die Muskelkarte</label><select id="pf_sex"><option value="m" ${S.settings.sex!=='w'?'selected':''}>Mann</option><option value="w" ${S.settings.sex==='w'?'selected':''}>Frau</option></select>
  <label class="lbl">Dein Ziel</label><select id="pf_goal">${Object.entries(GOALS).map(([k,v])=>`<option value="${k}" ${p.goal===k?'selected':''}>${v}</option>`).join('')}</select>
  <label class="lbl">Erfahrung</label><select id="pf_level">${Object.entries(LEVELS).map(([k,v])=>`<option value="${k}" ${p.level===k?'selected':''}>${v}</option>`).join('')}</select>
  <div class="row" style="margin-top:16px">${first?'<button class="grow" data-act="profSkip">Überspringen</button>':''}<button class="grow pri" data-act="profSave">${first?'Los geht\'s':'Speichern'}</button></div>`}
function profSave(){const p=PROF(),g=id=>$('#pf_'+id).value.trim();p.name=g('name');p.height=num(g('height'))||'';p.age=num(g('age'))||'';p.goal=g('goal');p.level=g('level');S.settings.sex=g('sex');
  const w=num(g('weight'));if(w&&w!==p.weight){p.weight=w;(S.measures=S.measures||[]).push({id:uid(),t:Date.now(),kg:w})}const gn=$('#pf_gym')&&$('#pf_gym').value.trim();if(gn){const g={id:'g_'+uid(),name:gn};GYMS().push(g);S.settings.gym=g.id}p.done=1;save()}

/* ---------- Plan-Assistent ---------- */
const POOL={
 chest:{gym:['Bankdrücken','Kurzhantel-Bankdrücken','Brustpresse'],mach:['Brustpresse','Brustpresse (Plate-Loaded)','Bankdrücken (Multipresse)'],db:['Kurzhantel-Bankdrücken','Floor Press','Liegestütze'],bw:['Liegestütze','Liegestütze kniend','Diamant-Liegestütze']},
 incline:{gym:['Schrägbankdrücken','Kurzhantel-Schrägbankdrücken','Schräge Brustpresse'],mach:['Schräge Brustpresse','Schrägbankdrücken (Multipresse)','Schräge Brustpresse (Plate-Loaded)'],db:['Kurzhantel-Schrägbankdrücken','Squeeze Press'],bw:['Pike-Liegestütze','Liegestütze']},
 fly:{gym:['Kabel-Crossover','Butterfly','Kurzhantel-Fliegende'],mach:['Butterfly','Kabel-Crossover','Kabel-Fliegende hoch nach tief'],db:['Kurzhantel-Fliegende','Schrägbank-Fliegende'],bw:['Fliegende mit Band','Fliegende (Schlingentrainer)']},
 shoulder:{gym:['Schulterdrücken stehend','Kurzhantel-Schulterdrücken','Schulterpresse'],mach:['Schulterpresse','Schulterpresse (Plate-Loaded)','Schulterdrücken (Multipresse)'],db:['Kurzhantel-Schulterdrücken','Arnold Press'],bw:['Pike-Liegestütze','Handstand-Liegestütze']},
 lateral:{gym:['Seitheben','Seitheben am Kabel'],mach:['Seitheben-Maschine','Seitheben am Kabel'],db:['Seitheben','Y-Raises auf der Schrägbank'],bw:['Band Pull-Aparts']},
 triceps:{gym:['Trizepsdrücken am Kabel (Seil)','French Press','Dips'],mach:['Trizepsdrücken am Kabel (Seil)','Trizeps-Maschine','Dip-Maschine','Überkopf-Trizepsdrücken am Kabel'],db:['Kurzhantel-Überkopfdrücken','Kickbacks'],bw:['Dips an der Bank','Diamant-Liegestütze']},
 vpull:{gym:['Klimmzüge','Latzug breit','Latzug eng'],mach:['Latzug breit','Latzug-Maschine','Latzug (Plate-Loaded)','Latzug eng'],db:['Pullover','Kurzhantelrudern beidarmig'],bw:['Klimmzüge','Rudern (Schlingentrainer)']},
 row:{gym:['Langhantelrudern','Rudern am Kabel sitzend','T-Bar-Rudern'],mach:['Rudern am Kabel sitzend','Rudern am Gerät','Rudern (Plate-Loaded)','Low-Row-Maschine'],db:['Kurzhantelrudern einarmig','Kurzhantelrudern beidarmig','Renegade Rows'],bw:['Inverted Rows','Band-Rudern','Rudern (Schlingentrainer)']},
 rear:{gym:['Face Pulls','Reverse Butterfly'],mach:['Reverse Butterfly','Face Pulls'],db:['Vorgebeugtes Seitheben'],bw:['Band Pull-Aparts']},
 biceps:{gym:['SZ-Curls','Kurzhantel-Curls','Kabel-Curls'],mach:['Kabel-Curls','Bizeps-Maschine','Bayesian Curls'],db:['Kurzhantel-Curls','Schrägbank-Curls'],bw:['Bizepscurl (Schlingentrainer)']},
 biceps2:{gym:['Hammer Curls','Scott-Curls'],mach:['Hammer Curls am Kabel (Seil)','Scott-Curls am Kabel'],db:['Hammer Curls','Konzentrationscurls'],bw:['Bizepscurl (Schlingentrainer)']},
 squat:{gym:['Kniebeugen','Hackenschmidt','Beinpresse'],mach:['Beinpresse','Hackenschmidt','Kniebeugen (Multipresse)','Pendulum Squat'],db:['Goblet Squats','Bulgarian Split Squats'],bw:['Kniebeugen ohne Gewicht','Jump Squats','Pistol Squat']},
 legpress:{gym:['Beinpresse','Bulgarian Split Squats'],mach:['Horizontale Beinpresse','Beinpresse','V-Squat'],db:['Ausfallschritte','Step-ups'],bw:['Ausfallschritte rückwärts','Wall Sit']},
 hinge:{gym:['Rumänisches Kreuzheben','Kreuzheben'],mach:['Rumänisches Kreuzheben (Multipresse)','Rückenstrecker-Maschine','Hyperextensions'],db:['Kurzhantel-RDL','Einbeiniges Rumänisches Kreuzheben'],bw:['Glute Bridge','Superman','Hyperextensions']},
 curl:{gym:['Beinbeuger sitzend','Beinbeuger liegend'],mach:['Beinbeuger sitzend','Beinbeuger liegend','Beinbeuger stehend'],db:['Kurzhantel-RDL'],bw:['Nordic Curls']},
 ext:{gym:['Beinstrecker'],mach:['Beinstrecker','Beinstrecker einbeinig'],db:['Step-ups'],bw:['Sissy Squats']},
 calves:{gym:['Wadenheben stehend','Wadenheben sitzend'],mach:['Wadenheben stehend','Wadenheben an der Beinpresse','Wadenheben sitzend'],db:['Wadenheben stehend'],bw:['Wadenheben stehend']},
 glute:{gym:['Hip Thrust','Kabel-Kickbacks'],mach:['Hip-Thrust-Maschine','Glute-Kickback-Maschine','Kabel-Kickbacks'],db:['Hip Thrust','Glute Bridge'],bw:['Glute Bridge','Glute Kickback am Boden']},
 abd:{gym:['Abduktoren-Maschine','Kabel-Abduktion'],mach:['Abduktoren-Maschine','Adduktoren-Maschine'],db:['Seitliche Ausfallschritte','Monster Walks mit Band'],bw:['Seitliches Beinheben','Clamshell','Fire Hydrants']},
 abs:{gym:['Kabel-Crunches','Beinheben hängend','Plank'],mach:['Bauchmaschine','Kabel-Crunches','Rotationsmaschine'],db:['Russian Twists','Plank','Dead Bug'],bw:['Plank','Crunches','Beinheben liegend','Mountain Climber']},
 cardio:{gym:['Crosstrainer','Laufband','Rudergerät'],mach:['Crosstrainer','Laufband','Fahrradergometer'],db:['Hampelmann','Burpees'],bw:['Hampelmann','High Knees','Burpees']}};
const DAYS={GK_A:['Ganzkörper A',['squat','chest','row','hinge','shoulder','vpull','curl','lateral','abs','biceps','triceps']],
 GK_B:['Ganzkörper B',['legpress','incline','vpull','glute','lateral','row','ext','triceps','biceps','abs']],
 GK_C:['Ganzkörper C',['hinge','chest','row','squat','rear','shoulder','calves','abs','biceps2','triceps']],
 PUSH:['Push (Brust, Schultern, Trizeps)',['chest','incline','shoulder','fly','lateral','triceps','triceps','abs']],
 PULL:['Pull (Rücken, Bizeps)',['vpull','row','row','rear','biceps','biceps2','abs','vpull']],
 LEGS:['Beine & Po',['squat','hinge','legpress','curl','ext','calves','glute','abs']],
 OK_A:['Oberkörper A',['chest','row','vpull','shoulder','lateral','biceps','triceps','fly']],
 OK_B:['Oberkörper B',['incline','vpull','row','rear','lateral','biceps2','triceps','abs']],
 UK_A:['Unterkörper A',['squat','hinge','legpress','curl','ext','calves','abs','glute']],
 UK_B:['Unterkörper B',['hinge','legpress','glute','curl','abd','calves','ext','abs']]};
const FOCUS={Brust:['fly','incline'],Rücken:['row','vpull'],Schultern:['lateral','rear'],Arme:['biceps','triceps'],Beine:['legpress','curl'],Po:['glute','abd'],Bauch:['abs']};
const FAM={PUSH:['Brust','Schultern','Arme'],PULL:['Rücken','Arme','Schultern'],LEGS:['Beine','Po','Bauch'],OK_A:['Brust','Rücken','Schultern','Arme'],OK_B:['Brust','Rücken','Schultern','Arme'],UK_A:['Beine','Po','Bauch'],UK_B:['Beine','Po','Bauch']};
let gen=null;
function genDefaults(){const p=PROF();return{goal:p.goal||'muskel',level:p.level||'neu',days:3,min:60,equip:'gym',focus:[],text:'',seed:0}}
function parseWish(t,o){t=(t||'').toLowerCase();let m;
  if(m=t.match(/(\d)\s*(x|mal|tage|tag)/))o.days=Math.min(6,Math.max(1,+m[1]));
  if(m=t.match(/(\d{2,3})\s*(min|minuten)/))o.min=+m[1];if(/(1|eine)\s*stunde/.test(t))o.min=60;if(/(anderthalb|1,5)\s*stunden/.test(t))o.min=90;
  if(/abnehm|fett|definier|kondition|ausdauer|fitness/.test(t))o.goal='abnehmen';else if(/kraft|stärker|staerker|schwer/.test(t))o.goal='kraft';else if(/straff|form|figur/.test(t))o.goal='straffen';else if(/muskel|masse|aufbau|breiter|größer/.test(t))o.goal='muskel';
  if(/ohne ger|körpergewicht|koerpergewicht|bodyweight|calisthenics/.test(t))o.equip='bw';else if(/zuhause|daheim|home|kurzhantel/.test(t))o.equip='db';else if(/maschine|gerät|geraet|kabel/.test(t))o.equip='mach';
  if(/anfänger|anfaenger|einsteig|neu im|wiedereinst/.test(t))o.level='neu';else if(/fortgeschritten|erfahren|profi/.test(t))o.level='fort';
  const add=f=>{if(!o.focus.includes(f))o.focus.push(f)};
  if(/brust/.test(t))add('Brust');if(/rücken|ruecken|kreuz|lat/.test(t))add('Rücken');if(/schulter/.test(t))add('Schultern');if(/\barm|bizeps|trizeps/.test(t))add('Arme');
  if(/\bbein|oberschenkel|wade/.test(t))add('Beine');if(/\bpo\b|po |gesäß|gesaess|hintern|glute|booty/.test(t))add('Po');if(/bauch|sixpack|core|rumpf/.test(t))add('Bauch');
  return o}
function buildPlan(o){const split=o.days<=1?['GK_A']:o.days===2?['GK_A','GK_B']:o.days===3?(o.level==='neu'||o.goal==='abnehmen'||o.goal==='straffen'?['GK_A','GK_B','GK_C']:['PUSH','PULL','LEGS']):o.days===4?['OK_A','UK_A','OK_B','UK_B']:o.days===5?['PUSH','PULL','LEGS','OK_A','UK_A']:['PUSH','PULL','LEGS','PUSH','PULL','LEGS'];
  const n={30:4,45:5,60:6,75:7,90:8}[o.min]||Math.max(4,Math.min(8,Math.round(o.min/11)));
  const seen={};
  return split.map((key,di)=>{const[name,slots0]=DAYS[key],v=(seen[key]=(seen[key]||0)+1)-1;let slots=slots0.slice();
    const fam=FAM[key]||Object.keys(FOCUS);const fs=o.focus.filter(f=>fam.includes(f)).map(f=>key==='PUSH'&&f==='Arme'?'triceps':key==='PULL'&&f==='Arme'?'biceps':key==='PULL'&&f==='Schultern'?'rear':key==='PUSH'&&f==='Schultern'?'lateral':FOCUS[f][(di+v)%FOCUS[f].length]);
    slots=[...slots.slice(0,3),...fs,...slots.slice(3)];
    const used=new Set(),items=[];
    for(const s of slots){if(items.length>=n-(o.goal==='abnehmen'?1:0))break;const c=POOL[s][o.equip]||POOL[s].gym;let pick=null;
      for(let k=0;k<c.length;k++){const nm=c[(k+o.seed+v)%c.length],id=slug(nm);if(MAP[id]&&!used.has(id)&&avail(MAP[id])){pick=id;break}}
      if(!pick)continue;used.add(pick);const ex=EX(pick),comp=items.length<2,foc=fs.includes(s);
      let sets=3,rmin=8,rmax=12,rest=90;
      if(o.goal==='kraft'&&comp){sets=4;rmin=4;rmax=6;rest=180}else if(o.goal==='kraft'){rmin=6;rmax=10;rest=120}
      else if(o.goal==='abnehmen'){rmin=12;rmax=15;rest=60}else if(o.goal==='straffen'){rmin=10;rmax=15;rest=75}else if(comp){rmin=6;rmax=10;rest=120}
      if(foc)sets++;if(o.level==='neu'&&sets>3)sets=3;
      if(ex.ty==='t'){rmin=30;rmax=60}if(ex.ty==='r'&&rmax<12){rmin=8;rmax=15}
      items.push({exId:pick,sets,rmin,rmax,rest})}
    if(o.goal==='abnehmen'){const c=POOL.cardio[o.equip];const id=slug(c[(o.seed+di)%c.length]);if(MAP[id])items.push(EX(id).ty==='c'?{exId:id,sets:1,rmin:10,rmax:20,rest:60}:{exId:id,sets:3,rmin:30,rmax:60,rest:45})}
    return{name:(split.filter(k=>k===key).length>1?name.replace(/ [ABC]$/,'')+' '+'ABC'[v]:name),items}})}
function genSheet(){const o=gen.o;
  const chips=(k,obj)=>`<div class="seg" style="flex-wrap:wrap">${Object.entries(obj).map(([v,l])=>`<button class="${String(o[k])===String(v)?'on':''}" data-act="genSet" data-k="${k}" data-v="${v}">${l}</button>`).join('')}</div>`;
  return `${head('Plan erstellen')}<div style="text-align:center;margin:-6px 0 4px"><img class="ic" src="img/ic/fant-plan.png" alt="" style="width:80px;height:80px"></div><p class="sm mute" style="margin-top:0">Beschreib kurz, was du willst – oder wähl unten aus. Beispiel: „3x pro Woche, Fokus Rücken und Po, lieber Maschinen, 60 Minuten“.</p>
  <textarea id="genText" placeholder="Was möchtest du trainieren oder erreichen?" style="min-height:80px">${esc(o.text)}</textarea>
  <label class="lbl">Ziel</label>${chips('goal',GOALS)}
  <label class="lbl">Tage pro Woche</label>${chips('days',{1:'1',2:'2',3:'3',4:'4',5:'5',6:'6'})}
  <label class="lbl">Dauer pro Training</label>${chips('min',{30:'30 min',45:'45 min',60:'60 min',75:'75 min',90:'90 min'})}
  <label class="lbl">Ausstattung</label>${chips('equip',EQUIPS)}
  <label class="lbl">Erfahrung</label>${chips('level',LEVELS)}
  <label class="lbl">Schwerpunkte (optional)</label><div class="seg" style="flex-wrap:wrap">${Object.keys(FOCUS).map(f=>`<button class="${o.focus.includes(f)?'on':''}" data-act="genFocus" data-f="${f}">${f}</button>`).join('')}</div>
  <button class="pri" style="width:100%;margin-top:14px;min-height:52px" data-act="genRun">Plan erstellen</button>
  <button style="width:100%;margin-top:8px" data-act="openClaude"><img class="ic" src="img/ic/ai.png" alt="" style="width:20px;height:20px"> Mit Claude erstellen (kostenlos)</button>`}
function readGenForm(){if($('#genText'))gen.o.text=$('#genText').value}
function planSheet(){const pl=gen.plan;return `${head('Dein Plan')}<p class="sm mute" style="margin-top:0">${esc(gen.tip||`${GOALS[gen.o.goal]} · ${pl.length} Tag${pl.length===1?'':'e'} pro Woche · ${EQUIPS[gen.o.equip]}`)}</p>
  ${pl.map(r=>`<div class="card"><h3>${esc(r.name)}</h3><div class="list">${r.items.map(i=>{const x=EX(i.exId);return `<div class="it" data-act="exInfo" data-id="${x.id}">${thumb(x)}<div class="grow">${esc(x.n)}<small>${i.sets} × ${i.rmin}–${i.rmax} ${x.ty==='t'?'Sek.':x.ty==='c'?'Min.':'Wdh.'} · Pause ${i.rest}s</small></div></div>`}).join('')}</div></div>`).join('')}
  <button class="pri" style="width:100%;min-height:52px" data-act="genSave">Alle ${pl.length} Routinen übernehmen</button>
  <div class="row" style="margin-top:8px">${gen.src==='ai'?'':'<button class="grow" data-act="genAgain"><img class="ic" src="img/ic/dice.png" alt="" style="width:20px;height:20px"> Andere Übungen</button>'}<button class="grow" data-act="closeSheet">Anpassen</button></div>`}
function aiPrompt(){const o=gen.o,p=PROF();
  const names=ALL().map(x=>x.n).join('; ');
  return `Du bist ein erfahrener Personal Trainer. Erstelle mir einen Trainingsplan für meine App „Hantelfant“.
Über mich: ${p.name||'k. A.'}, ${S.settings.sex==='w'?'weiblich':'männlich'}, Alter ${p.age||'k. A.'}, Größe ${p.height||'k. A.'} cm, Gewicht ${lastKg()||p.weight||'k. A.'} kg.
Ziel: ${GOALS[o.goal]}. Erfahrung: ${LEVELS[o.level]}. Tage pro Woche: ${o.days}. Dauer pro Training: ${o.min} Minuten. Ausstattung: ${EQUIPS[o.equip]}. Schwerpunkte: ${o.focus.join(', ')||'keine'}.
Mein Wunsch in eigenen Worten: ${o.text||'–'}

Regeln:
- Verwende AUSSCHLIESSLICH Übungen aus dieser Liste und schreibe ihre Namen exakt so: ${names}
- Antworte nur mit einem JSON-Codeblock in genau diesem Format:
{"tip":"ein kurzer Satz, warum der Plan so aufgebaut ist","routines":[{"name":"Name des Trainingstags","items":[{"exercise":"exakter Name aus der Liste","sets":3,"rmin":8,"rmax":12,"rest":90}]}]}`}
function parseAI(txt){const t=String(txt||'');const d=JSON.parse(t.slice(t.indexOf('{'),t.lastIndexOf('}')+1));
  const byName={};for(const x of ALL())byName[x.n.toLowerCase()]=x.id;let miss=0;
  const plan=(d.routines||[]).map(rt=>({name:String(rt.name||'Training'),items:(rt.items||[]).map(i=>{const id=byName[String(i.exercise||'').toLowerCase().trim()]||matchName(i.exercise);if(!(id&&MAP[id])){miss++;return null}return{exId:id,sets:+i.sets||3,rmin:+i.rmin||8,rmax:+i.rmax||12,rest:+i.rest||90}}).filter(Boolean)})).filter(r=>r.items.length);
  if(!plan.length)throw 0;return{plan,tip:(d.tip||'')+(miss?` (${miss} unbekannte Übung${miss>1?'en':''} übersprungen)`:'')}}
function claudeSheet(){return `${head('Plan mit Claude')}<p class="sm mute" style="margin-top:0">Kostenlos über die normale Claude-App – in 3 Schritten:</p>
  <div class="card"><b>1. Prompt kopieren</b><p class="sm mute">Enthält dein Profil, deinen Wunsch und alle Übungen der App.</p><button class="pri" style="width:100%" data-act="copyAiPrompt">Prompt kopieren</button><textarea readonly id="aiPrompt" style="margin-top:8px;min-height:70px;font-size:12px">${esc(aiPrompt())}</textarea></div>
  <div class="card"><b>2. In Claude einfügen</b><p class="sm mute">Claude-App öffnen, neuen Chat starten, Prompt einfügen und absenden.</p><a href="https://claude.ai/new" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;min-height:44px;border-radius:10px;background:var(--card2);color:var(--ink);font-weight:600;text-decoration:none">Claude öffnen ↗</a></div>
  <div class="card"><b>3. Antwort hier einfügen</b><p class="sm mute">Claudes Antwort (den Code-Block) kopieren und hier einfügen.</p><textarea id="aiAnswer" placeholder='{"tip": … "routines": …}'></textarea><button class="pri" style="width:100%;margin-top:8px" data-act="aiImport">Plan übernehmen</button></div>`}

/* ---------- Erfolge ---------- */
const TIER={b:'#c07a45',s:'#b8bec7',g:'#e2b53a',p:'#e2312b'};
const BIG=['bankdru-cken','kniebeugen','kreuzheben'];
function achData(){const ws=S.workouts,n=ws.length,V=ws.reduce((a,w)=>a+wVol(w),0)/1000,si=streakInfo(),bw=+lastKg()||0,cis=CI();
  const maxKg=id=>{let m=0;for(const w of ws)for(const e of w.exercises)if(e.exId===id)for(const s of e.sets)if(s.t!=='W'&&s.kg>m)m=s.kg;return m};
  const kgs=(S.measures||[]).filter(x=>x.kg).sort((a,b)=>a.t-b.t),wdiff=kgs.length>1?Math.abs(kgs.at(-1).kg-kgs[0].kg):0;
  const prs=ws.reduce((a,w)=>a+(w.prs||[]).length,0),sets=ws.reduce((a,w)=>a+wSets(w),0);
  const hr=w=>new Date(w.start).getHours(),wd=w=>new Date(w.start).getDay();
  const exs=new Set();let cardio=0;for(const w of ws)for(const e of w.exercises){exs.add(e.exId);if(EX(e.exId).ty==='c')cardio++}
  const longest=Math.max(0,...ws.map(w=>(w.end-w.start)/6e4));
  // [id, Titel, Beschreibung, Icon, Stufe, aktueller Wert, Ziel, Einheit]
  return [
   ['t1','Erster Schritt','Dein erstes Training abgeschlossen','fant-cheer','b',n,1,''],
   ['t10','Dranbleiber','10 Trainings abgeschlossen','trophy','b',n,10,' Trainings'],
   ['t25','Gewohnheitstier','25 Trainings abgeschlossen','trophy','s',n,25,' Trainings'],
   ['t50','Halbe Hundert','50 Trainings abgeschlossen','trophy','g',n,50,' Trainings'],
   ['t100','Hantel-Hundert','100 Trainings abgeschlossen','trophy','p',n,100,' Trainings'],
   ['s4','Ein Monat am Stück','4 Wochen in Folge trainiert','flame','b',si.weeks,4,' Wochen'],
   ['s12','Vierteljahr','12 Wochen in Folge trainiert','flame','s',si.weeks,12,' Wochen'],
   ['s26','Halbjahres-Held','26 Wochen in Folge trainiert','flame','g',si.weeks,26,' Wochen'],
   ['s52','Ein ganzes Jahr','52 Wochen in Folge trainiert','flame','p',si.weeks,52,' Wochen'],
   ['v6','Elefantenstark','6 Tonnen bewegt – so viel wiegt ein Elefant','fant-cheer','b',V,6,' t'],
   ['v60','Elefantenherde','60 Tonnen bewegt – eine Herde aus 10 Elefanten','fant-cheer','s',V,60,' t'],
   ['v300','Schwertransport','300 Tonnen bewegt','fant-cheer','g',V,300,' t'],
   ['v1000','Tausend Tonnen','1.000 Tonnen bewegt','fant-cheer','p',V,1000,' t'],
   ['bench','Bank = Körpergewicht','Bankdrücken mit deinem Körpergewicht','biceps','s',bw?maxKg('bankdru-cken')/bw*100:0,100,' %'],
   ['squat','Starke Beine','Kniebeugen mit dem 1,5-fachen Körpergewicht','biceps','g',bw?maxKg('kniebeugen')/bw*100:0,150,' %'],
   ['dead','Doppeltes Gewicht','Kreuzheben mit dem 2-fachen Körpergewicht','biceps','p',bw?maxKg('kreuzheben')/bw*100:0,200,' %'],
   ['pr10','Rekordjäger','10 persönliche Rekorde aufgestellt','trophy','s',prs,10,' Rekorde'],
   ['pr50','Rekordmaschine','50 persönliche Rekorde aufgestellt','trophy','g',prs,50,' Rekorde'],
   ['sets1k','Tausend Sätze','1.000 Sätze geschafft','stats','g',sets,1000,' Sätze'],
   ['var50','Allrounder','50 verschiedene Übungen trainiert','dice','s',exs.size,50,' Übungen'],
   ['cardio10','Ausdauer-Ass','10 Cardio-Einheiten absolviert','stopwatch','s',cardio,10,' Einheiten'],
   ['long','Marathon-Einheit','Ein Training länger als 2 Stunden','stopwatch','b',longest,120,' min'],
   ['early','Frühaufsteher','Ein Training vor 7 Uhr begonnen','calendar','b',ws.some(w=>hr(w)<7)?1:0,1,''],
   ['night','Nachteule','Ein Training nach 21 Uhr begonnen','moon','b',ws.some(w=>hr(w)>=21)?1:0,1,''],
   ['weekend','Wochenend-Krieger','10 Trainings am Wochenende','calendar','s',ws.filter(w=>wd(w)===0||wd(w)===6).length,10,' Trainings'],
   ['ci1','Erster Check-in','Erstes Fortschrittsfoto gemacht','camera','b',cis.length,1,''],
   ['ci12','Dokumentar','12 wöchentliche Check-ins','beforeafter','g',cis.length,12,' Check-ins'],
   ['kg5','Verwandlung','5 kg Körpergewicht verändert','scale','g',wdiff,5,' kg'],
   ['plan','Planer','Einen Trainingsplan erstellen lassen','fant-plan','b',S.routines.some(r=>/^(Plan |Mein Plan)/.test(r.folder||''))?1:0,1,''],
   ['meas','Vermessen','10 Messungen eingetragen','tape','b',(S.measures||[]).length,10,' Messungen']]}
function achCheck(){const A=S.ach=S.ach||{},neu=[];const first=!S.achInit;
  for(const a of achData())if(a[5]>=a[6]&&!A[a[0]]){A[a[0]]=Date.now();if(!first)neu.push(a)}
  if(first)S.achInit=1;if(neu.length||first)save();return neu}
const BADGES=new Set('t1,t10,t25,t50,t100,s4,s12,s26,s52,v6,v60,v300,v1000,bench,squat,dead,pr10,pr50,sets1k,var50,cardio10,long,early,night,weekend,ci1,ci12,kg5,plan,meas'.split(',').filter(Boolean));
function badgeImg(a){return BADGES.has(a[0])?`<img src="img/badge/${a[0]}.png" alt="" class="full">`:`<img src="img/ic/${a[3]}.png" alt="">`}
function badge(a,act=true){const A=S.ach||{},ok=!!A[a[0]],pct=Math.min(100,a[5]/a[6]*100);
  return `<div class="bdg ${ok?'':'lock'}" ${act?`data-act="achView" data-id="${a[0]}"`:''} style="--tier:${ok?TIER[a[4]]:'var(--line)'}"><div class="rg">${badgeImg(a)}</div><b>${esc(a[1])}</b>${ok?`<small>${new Date(A[a[0]]).toLocaleDateString('de-DE')}</small>`:a[6]>1?`<div class="pbar"><i style="width:${pct}%"></i></div>`:''}</div>`}
function achToast(neu){if(neu.length)openSheet(()=>`${head('Neuer Erfolg!')}<div class="badges">${neu.map(x=>badge(x,false)).join('')}</div><button class="pri" style="width:100%;margin-top:12px" data-act="closeSheet">Klasse!</button>`)}
function achSheet(){const L=achData(),A=S.ach||{},got=L.filter(a=>A[a[0]]).length;
  return `${head('Erfolge')}<div class="card row"><img src="img/ic/trophy.png" alt="" style="width:54px"><div class="grow"><b style="font-size:22px">${got} von ${L.length}</b><div class="pbar" style="height:8px"><i style="width:${got/L.length*100}%"></i></div></div></div>
  <div class="sec">Freigeschaltet</div><div class="badges">${L.filter(a=>A[a[0]]).map(a=>badge(a)).join('')||'<div class="empty" style="grid-column:1/-1">Noch keine – dein erstes Training bringt den ersten Erfolg!</div>'}</div>
  <div class="sec">Noch offen</div><div class="badges">${L.filter(a=>!A[a[0]]).sort((x,y)=>y[5]/y[6]-x[5]/x[6]).map(a=>badge(a)).join('')}</div>`}
function achView(id){const a=achData().find(x=>x[0]===id),A=S.ach||{},ok=!!A[id],f=v=>a[7]===' t'||a[7]===' kg'?fmt(v,1):fmt(Math.floor(v),0);
  return `${head(a[1])}<div style="display:grid;place-items:center;margin:6px 0 10px"><div class="bdg ${ok?'':'lock'}" style="--tier:${ok?TIER[a[4]]:'var(--line)'};background:none"><div class="rg" style="width:120px;height:120px;box-shadow:inset 0 0 0 5px var(--tier)">${BADGES.has(id)?`<img src="img/badge/${id}.png" alt="" style="width:120px;height:120px">`:`<img src="img/ic/${a[3]}.png" alt="" style="width:84px;height:84px">`}</div></div></div>
  <p style="text-align:center;margin:0 0 10px">${esc(a[2])}</p>
  ${ok?`<p class="mute sm" style="text-align:center">Freigeschaltet am ${new Date(A[id]).toLocaleDateString('de-DE',{day:'numeric',month:'long',year:'numeric'})}</p>`
    :a[6]>1?`<div class="card"><div class="row"><span class="grow">Fortschritt</span><b>${f(a[5])} / ${f(a[6])}${a[7]}</b></div><div class="pbar" style="height:8px"><i style="width:${Math.min(100,a[5]/a[6]*100)}%"></i></div>${/bench|squat|dead/.test(id)&&!lastKg()?'<p class="sm mute">Trag dein Körpergewicht ein (Profil oder Check-in), damit das gemessen werden kann.</p>':''}</div>`:'<p class="mute sm" style="text-align:center">Noch nicht geschafft.</p>'}`}

/* ---------- Studios ---------- */
const GYMS=()=>(S.gyms=S.gyms||[]);
let pendingGym=null;
const gymName=id=>{const g=GYMS().find(x=>x.id===id);return g?g.name:''};
const gymTag=id=>id&&gymName(id)?` <span class="mute sm" style="white-space:nowrap"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" style="vertical-align:-2px"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.4"/></svg> ${esc(gymName(id))}</span>`:'';
function distM(a,b,c,d){const R=6371e3,r=Math.PI/180,x=(c-a)*r,y=(d-b)*r,s=Math.sin(x/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin(y/2)**2;return 2*R*Math.asin(Math.sqrt(s))}
function getPos(){return new Promise((res,rej)=>{if(!navigator.geolocation)return rej();navigator.geolocation.getCurrentPosition(p=>res(p.coords),rej,{enableHighAccuracy:false,timeout:8000,maximumAge:20000})})}
function autoGym(){const gs=GYMS().filter(g=>g.lat);if(!gs.length||!S.active)return;const wid=S.active.id;
  getPos().then(c=>{let best=null,bd=1e9;for(const g of gs){const d=distM(c.latitude,c.longitude,g.lat,g.lng);if(d<bd){bd=d;best=g}}
    const A=S.active;if(!A||A.id!==wid||bd>600||A.gym===best.id)return;
    const untouched=!A.exercises.some(e=>e.sets.some(s=>s.done));A.gym=best.id;
    if(untouched){pendingGym=best.id;A.exercises=A.exercises.map(e=>newAE(e.exId,{sets:e.sets.length,rmin:e.rmin,rmax:e.rmax,rest:e.rest}));pendingGym=null}
    save();if(view==='train'&&!sheets.length)render()}).catch(()=>{})}
function gymsSheet(){const gs=GYMS(),def=S.settings.gym;return `${head('Meine Studios')}<p class="sm mute" style="margin-top:0">Pro Studio merkt sich die App die Gewichte an den Geräten getrennt. Mit gespeichertem Standort erkennt sie das Studio beim Trainingsstart automatisch.</p>
  <div class="list">${gs.map(g=>`<div class="it" style="cursor:default"><span class="ico" style="background:${g.id===def?'var(--red)':'var(--card2)'};color:${g.id===def?'#fff':'inherit'}"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" style="vertical-align:-2px"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.4"/></svg></span><div class="grow">${esc(g.name)}<small>${g.id===def?'Standard-Studio · ':''}${g.lat?'Standort gespeichert':'kein Standort'} · ${S.workouts.filter(w=>w.gym===g.id).length} Trainings</small></div>
    ${g.id===def?'':`<button class="ghost sm" data-act="gymDef" data-id="${g.id}">Standard</button>`}<button class="ghost sm" data-act="openEquip" data-id="${g.id}">Geräte</button><button class="ghost sm" data-act="gymLoc" data-id="${g.id}" aria-label="Standort speichern"><img class="ic" src="img/ic/pin.png" alt="" style="width:22px;height:22px"></button><button class="ghost danger" data-act="gymDel" data-id="${g.id}" aria-label="Löschen">✕</button></div>`).join('')||'<div class="empty">Noch kein Studio angelegt.</div>'}</div>
  <div class="card" style="margin-top:12px"><b>Studio hinzufügen</b><input id="gymNew" placeholder="z. B. Clever Fit Schrobenhausen" style="margin-top:8px"><label class="row sm" style="margin-top:8px;gap:8px"><input type="checkbox" id="gymHere" style="width:22px;min-height:22px" checked> Ich bin gerade dort – Standort speichern</label>
  <button class="pri" style="width:100%;margin-top:10px" data-act="gymAdd">Hinzufügen</button></div>`}

/* ---------- Funktions-Schalter ---------- */
const FEATS=[['wake','Bildschirm im Workout anlassen']];
const on=k=>!(S.settings.f&&S.settings.f[k]===false);

/* ---------- Wochenplan ---------- */
const WD=['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'];
const WPL=()=>(S.wplan=S.wplan||{days:{},start:weekStart()});
const todayWd=()=>(new Date().getDay()+6)%7+1;
const planRid=wd=>{const id=WPL().days[wd];return S.routines.some(r=>r.id===id)?id:null};
function isDeload(){const ev=+S.settings.deload||0;if(!ev)return false;const k=Math.floor((weekStart()-mondayOf(WPL().start))/(7*DAY));return (k+1)%ev===0}
function planCard(){if(!on('plan'))return '';const P=WPL(),any=Object.values(P.days).some(Boolean);if(!any||S.active)return '';
  const wd=todayWd(),rid=planRid(wd),r=S.routines.find(x=>x.id===rid),dl=isDeload();
  const t0=new Date(new Date().toDateString()).getTime(),done=rid&&S.workouts.some(w=>w.start>=t0&&w.routineId===rid);
  if(r)return `<div class="card row" style="margin-bottom:12px;border:1px solid var(--line)"><img class="ic" src="img/ic/${dl?'deload':'calendar'}.png" alt="" style="width:42px;height:42px"><div class="grow"><div class="sm mute">Heute dran${dl?' · <b style="color:var(--yel)">Deload-Woche</b>':''}</div><b style="font-size:18px">${esc(r.name)}</b>${dl?'<div class="sm mute">Halbe Sätze, ca. 60 % Gewicht – Erholung!</div>':''}</div>${done?'<span class="chip" style="background:var(--grn);color:#fff">✓ Erledigt</span>':`<button class="pri" data-act="startRoutine" data-id="${r.id}">Start</button>`}</div>`;
  let nx='';for(let k=1;k<=7;k++){const d=(wd-1+k)%7+1,id=planRid(d);if(id){nx=`${WD[d-1]}: ${esc(S.routines.find(x=>x.id===id).name)}`;break}}
  return `<div class="card row" style="margin-bottom:12px"><img class="ic" src="img/ic/moon.png" alt="" style="width:42px;height:42px"><div class="grow"><b>Heute Ruhetag</b>${nx?`<div class="sm mute">Als Nächstes – ${nx}</div>`:''}</div><button class="ghost" data-act="openWplan" aria-label="Wochenplan">›</button></div>`}
function wplanSheet(){const P=WPL();return `${head('Wochenplan')}<p class="sm mute" style="margin-top:0">Leg fest, an welchem Tag welche Routine dran ist. Die Startseite zeigt dir dann „Heute dran“.</p>
  ${WD.map((d,i)=>`<div class="row" style="margin:6px 0"><b style="width:6.5em">${d}</b><select class="grow" data-f="wpday" data-d="${i+1}"><option value="">Ruhetag</option>${S.routines.map(r=>`<option value="${r.id}" ${P.days[i+1]===r.id?'selected':''}>${esc(r.name)}${r.folder?' · '+esc(r.folder):''}</option>`).join('')}</select></div>`).join('')}
  <label class="lbl"><img class="ic" src="img/ic/deload.png" alt="" style="width:18px;height:18px"> Deload-Woche (Erholung)</label><select data-f="deload"><option value="0">Aus</option>${[4,6,8].map(n=>`<option value="${n}" ${+S.settings.deload===n?'selected':''}>Jede ${n}. Woche</option>`).join('')}</select>
  <p class="sm mute">In der Deload-Woche halbiert die App die Sätze und schlägt rund 60 % deines Gewichts vor. ${isDeload()?'<b>Diese Woche ist Deload.</b>':''}</p>`}

