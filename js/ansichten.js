/* ---------- Ansichten ---------- */
let view='home';
const VIEWS={};
VIEWS.train=()=>{
  const A=S.active;
  if(!A){
    $('#title').textContent='Training';
    return `<button class="pri" style="width:100%;min-height:56px;font-size:18px" data-act="startEmpty">+ Leeres Training starten</button>
    <button style="width:100%;margin-top:8px;min-height:50px" data-act="openGen"><img class="ic" src="img/ic/fant-plan.png" alt="" style="width:30px;height:30px"> Trainingsplan erstellen lassen</button>
    <button style="width:100%;margin-top:8px" data-act="openWplan"><img class="ic" src="img/ic/calendar.png" alt="" style="width:24px;height:24px"> Wochenplan${Object.values(WPL().days).some(Boolean)?' bearbeiten':' einrichten'}</button>
    <div class="sec" style="margin:22px 0 8px">Meine Routinen</div><div class="row" style="gap:6px;margin-bottom:10px"><button class="grow" data-act="newRoutine">+ Neue Routine</button><button data-act="newFolder">+ Ordner</button><button data-act="importRoutine">Importieren</button></div>
    ${(()=>{const rc=r=>`<div class="card"><div class="row"><div class="grow" data-act="editRoutine" data-id="${r.id}" style="cursor:pointer"><h3>${esc(r.name)}</h3><div class="mute sm">${r.items.length} Übungen · ${r.items.map(i=>esc(EX(i.exId).n)).join(', ')}</div>${r.items.length?`<div class="rth">${r.items.slice(0,7).map(i=>thumb(EX(i.exId))).join('')}${r.items.length>7?`<span class="ico">+${r.items.length-7}</span>`:''}</div>`:''}</div><button class="ghost" data-act="routineMenu" data-id="${r.id}" aria-label="Optionen">⋯</button><button class="pri" data-act="startRoutine" data-id="${r.id}">Start</button></div></div>`;const fs=[...new Set([...S.routines.map(r=>r.folder||''),...(S.folders||[])])].sort((a,b)=>!a?1:!b?-1:a.localeCompare(b,'de'));
      if(fs.length<=1&&!fs[0])return S.routines.map(rc).join('');
      return fs.map(f=>{const rs=S.routines.filter(r=>(r.folder||'')===f),cl=(S.settings.closed||{})[f];return `<div class="row" style="align-items:center"><button class="folder grow" style="text-align:left" data-act="toggleFolder" data-f="${esc(f)}">${cl?'▸':'▾'} ${esc(f||'Ohne Ordner')} (${rs.length})</button>${f?`<button class="ghost sm" style="min-height:32px" data-act="newRoutine" data-f="${esc(f)}">+ Routine</button>`:''}</div>${cl?'':rs.map(rc).join('')||(f?'<div class="mute sm" style="margin:0 0 8px 4px">Noch leer</div>':'')}`}).join('')})()||'<div class="empty">Noch keine Routinen – leg deine erste an.</div>'}`}
  $('#title').textContent='Workout';
  return `<div class="wk-head"><div class="grow" style="flex:1"><input data-f="wname" value="${esc(A.name)}" aria-label="Name des Trainings"><div class="mute sm row" style="gap:6px">${dday(A.start)}${GYMS().length?`<select data-f="wgym" aria-label="Studio" style="min-height:30px;width:auto;padding:0 8px;font-size:13px;border-radius:8px"><option value="">Kein Studio</option>${GYMS().map(g=>`<option value="${g.id}" ${A.gym===g.id?'selected':''}>${esc(g.name)}</option>`).join('')}</select>`:`<button class="ghost sm" style="min-height:30px;padding:0 6px;color:var(--mute)" data-act="openGyms">+ Studio</button>`}</div></div></div>
  ${A.exercises.map(exCard).join('')||'<div class="empty">Füge deine erste Übung hinzu.</div>'}
  <button style="width:100%;margin-top:4px" data-act="addEx">+ Übung hinzufügen</button>
  <div class="row" style="margin-top:14px"><button class="grow danger" data-act="discard">Verwerfen</button><button class="grow pri" data-act="finish">Training beenden</button></div>`};
function actSummary(){const A=S.active;let v=0,n=0;for(const e of A.exercises)for(const s of e.sets)if(s.done){n++;if(s.t!=='W')v+=num(s.kg)*num(s.reps)}return `${n} ${n===1?"Satz":"Sätze"} · ${vol(v)}`}
function prevSets(exId){const L=lastSession(exId);return L?L.e.sets:[]}
function pvTxt(s,ty){if(!s)return'–';return ty==='w'?`${fmt(s.kg)}×${s.reps}`:ty==='r'?`${s.reps}`:ty==='t'?clock(s.sec):`${fmt(s.min)}′ ${s.km?fmt(s.km)+'km':''}`}
function ph(ae,j,sug,prev){const s=ae.sets[j];if(sug&&s.t!=='W')return{kg:fmt(sug.kg),reps:sug.reps};const p=prev[j]||prev.at(-1);return p?{kg:fmt(p.kg||0),reps:p.reps||'',sec:p.sec||'',min:p.min?fmt(p.min):'',km:p.km?fmt(p.km):''}:{}}
function exCard(ae,i){
  const ex=EX(ae.exId),sug=suggest(ae),prev=prevSets(ae.exId);let n=0;
  const cols=ex.ty==='w'?['kg','Wdh.']:ex.ty==='r'?['Wdh.']:ex.ty==='t'?['Sek.']:['Min','km'];
  const keys=ex.ty==='w'?['kg','reps']:ex.ty==='r'?['reps']:ex.ty==='t'?['sec']:['min','km'];const RIR=on('rir')&&(ex.ty==='w'||ex.ty==='r');
  const rows=ae.sets.map((s,j)=>{const p=ph(ae,j,sug,prev);const lab=s.t==='N'?++n:s.t;
    return `<tr class="${s.done?'done':''}" data-i="${i}" data-j="${j}"><td><button class="badge ${s.t}" data-act="cycleType" data-i="${i}" data-j="${j}" aria-label="Satztyp ändern">${lab}</button></td><td class="pv">${pvTxt(prev[j],ex.ty)}</td>
    ${keys.map(k=>`<td><input data-f="set" data-k="${k}" data-i="${i}" data-j="${j}" inputmode="decimal" value="${esc(s[k])}" placeholder="${esc(p[k]??'')}"></td>`).join('')}
    ${RIR?`<td class="rir"><select data-f="rirv" data-i="${i}" data-j="${j}" aria-label="Wiederholungen in Reserve"><option value="">–</option>${['0','1','2','3','4+'].map(o=>`<option ${s.rir===o?'selected':''}>${o}</option>`).join('')}</select></td>`:''}
    <td><button class="ck" data-act="check" data-i="${i}" data-j="${j}" aria-label="Satz abhaken">✓</button></td></tr>`}).join('');
  const SI=ssInfo(S.active),sg=ae.ss&&SI.g[ae.ss];
  return `<div class="card ex" ${sg?`style="border-left:4px solid var(--blue);${sg[0]!==i?'margin-top:-8px;border-top-left-radius:0;border-top-right-radius:0;':''}${sg.at(-1)!==i?'margin-bottom:0;border-bottom-left-radius:0;border-bottom-right-radius:0;':''}"`:''}>${sg&&sg[0]===i?`<div class="chip" style="background:var(--blue);color:#fff;margin-bottom:8px;white-space:normal"><img class="ic" src="img/ic/link.png" alt="" style="width:16px;height:16px;vertical-align:-3px"> Supersatz ${SI.letter(ae.ss)} · abwechselnd, Pause erst nach der letzten Übung</div>`:''}<div class="row"><span data-act="exInfo" data-id="${ex.id}">${thumb(ex)}</span><h3 class="grow" data-act="exInfo" data-id="${ex.id}">${esc(ex.n)}<small>${esc(ex.m)} · ${esc(ex.e)}${ex.ty==='w'||ex.ty==='r'?` · Ziel ${ae.rmin}–${ae.rmax} Wdh.`:''} · Pause ${ae.rest}s</small></h3>
  <button class="ghost" data-act="exMenu" data-i="${i}" aria-label="Optionen">⋯</button></div>
  ${SETUP_EQ.includes(ex.e)?`<div class="row sm" style="margin:2px 0 8px;gap:6px"><span class="mute">Einstellung:</span><input class="note grow" style="margin:0;min-height:34px" data-f="setup" data-id="${ex.id}" value="${esc(getSetup(ex.id))}" placeholder="z. B. Sitz 4, Polster 2"></div>`:''}
  ${sug?`<div class="sug ${sug.up?'up':''}"><div><b>${fmt(sug.kg)} kg × ${sug.reps}</b><div class="sm mute">${esc(sug.why)}</div></div><button data-act="applySug" data-i="${i}">Übernehmen</button></div>`:''}
  <table class="sets"><thead><tr><th>Satz</th><th>Vorher</th>${cols.map(c=>`<th>${c}</th>`).join('')}${RIR?'<th title="Wiederholungen in Reserve">RIR</th>':''}<th>✓</th></tr></thead><tbody>${rows}</tbody></table>
  <div class="row" style="margin-top:6px"><button class="grow" data-act="addSet" data-i="${i}">+ Satz</button></div>
  <input class="note" data-f="note" data-i="${i}" value="${esc(ae.note||'')}" placeholder="Notiz (z. B. Sitzhöhe 4, Griff eng)"></div>`}

function wCard(w){const prs=w.prs||[];return `<div class="card" data-act="wDetail" data-id="${w.id}" style="cursor:pointer"><div class="row"><h3 class="grow">${esc(w.name)}</h3><span class="mute sm">${dday(w.start)}</span></div>${w.gym&&gymName(w.gym)?`<div>${gymTag(w.gym)}</div>`:''}
  <div class="row sm mute" style="margin:4px 0 8px"><span><img class="ic" src="img/ic/stopwatch.png" alt="" style="width:16px;height:16px"> ${dur(w.end-w.start)}</span><span>· ${vol(wVol(w))}</span><span>· ${wSets(w)} Sätze</span>${prs.length?`<span class="pr">· ${prs.length} PR</span>`:''}</div>
  <div class="sm">${w.exercises.map(e=>`${e.sets.length}× ${esc(EX(e.exId).n)}`).join('<br>')}</div></div>`}

VIEWS.routines=()=>{view='train';return VIEWS.train()};

VIEWS.home=()=>{$('#title').textContent='Hantelfant';
  const ws=S.workouts.filter(w=>w.start>=weekStart()),last=sorted()[0],A=S.active;
  const sets=ws.reduce((a,w)=>a+wSets(w),0),v=ws.reduce((a,w)=>a+wVol(w),0);
  return `<div class="mute sm" style="margin:-4px 0 12px">${PROF().name?'Hallo '+esc(PROF().name)+' · ':''}${new Date().toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long'})}</div>
  ${A?`<div class="card live" data-act="go" data-v="train"><div class="grow"><b>Workout läuft</b><div class="sm">${esc(A.name)} · ${actSummary()}</div></div><span class="clock" id="wtime">${clock((Date.now()-A.start)/1000)}</span></div>`
     :`<button class="pri" style="width:100%;min-height:56px;font-size:18px;margin-bottom:${last?6:12}px" data-act="go" data-v="train">Training starten</button>${last?`<button style="width:100%;margin-bottom:12px" data-act="repeatLast">↻ Wiederholen: ${esc(last.name.replace(/ \(Deload\)$/,''))}</button>`:''}`}
  ${homeOrder().filter(homeOn).map(k=>HOMEPART[k]()).join('')}
  <button class="ghost sm" style="width:100%;margin-top:14px" data-act="openHome">Startseite anpassen</button>`};
const HOMEPART={next:()=>nextCard(),mr:()=>S.active?'':mrCard(),plan:()=>planCard(),
  backup:()=>`${backupDue()?`<div class="card due" data-act="openBackup" style="cursor:pointer"><img class="ic" src="img/ic/backup.png" alt="" style="width:40px;height:40px"><div class="grow"><b>Zeit für ein Backup</b><div class="sm mute">Deine Daten liegen nur auf diesem Handy – sichere sie einmal im Monat.</div></div><span class="mute">›</span></div>`:''}`,
  ci:()=>`${ciDue()?`<div class="card due" data-act="openCi" style="cursor:pointer"><img class="ic" src="img/ic/camera.png" alt="" style="width:40px;height:40px"><div class="grow"><b>Wöchentlicher Check-in</b><div class="sm mute">Foto und Gewicht für diese Woche fehlen noch</div></div><span class="mute">›</span></div>`:''}`,
  stats:()=>{const ws=S.workouts.filter(w=>w.start>=weekStart()),sets=ws.reduce((a,w)=>a+wSets(w),0),v=ws.reduce((a,w)=>a+wVol(w),0);return `<div class="stats"><div class="stat"><b>${ws.length}</b><span>Trainings diese Woche</span></div><div class="stat"><b>${sets}</b><span>Sätze</span></div><div class="stat"><b>${vol(v)}</b><span>Volumen</span></div></div><div style="height:12px"></div>`},
  body:()=>bodyCard(),tip:()=>S.active?'':balanceTip(),
  recap:()=>`${S.workouts.length?`<button style="width:100%;margin-top:-2px" data-act="openRecap"><img class="ic" src="img/ic/share.png" alt="" style="width:22px;height:22px"> Wochenrückblick als Bild teilen</button>`:''}`,
  last:()=>{const last=sorted()[0];return `<div class="sec">Letztes Training</div>${last?lastCard(last):'<div class="card empty">Hier erscheint dein letztes Training.<br><span class="sm">Tipp: Unter Profil kannst du deine Daten aus Hevy übernehmen.</span></div>'}`}};
function lastCard(w){const prs=w.prs||[];
  return `<div class="card"><div class="row" data-act="wDetail" data-id="${w.id}" style="cursor:pointer"><div class="grow"><h3>${esc(w.name)}</h3><div class="mute sm">${dday(w.start)}${gymTag(w.gym)}</div></div><span class="mute">›</span></div>
  <div class="row" style="margin:10px 0 4px"><span class="chip"><img class="ic" src="img/ic/stopwatch.png" alt="" style="width:16px;height:16px"> ${dur(w.end-w.start)}</span><span class="chip">${vol(wVol(w))}</span><span class="chip">${wSets(w)} Sätze</span>${prs.length?`<span class="chip pr"><img class="ic" src="img/ic/trophy.png" alt="" style="width:16px;height:16px"> ${prs.length} PR</span>`:''}</div>
  <div class="list">${w.exercises.map(e=>{const ex=EX(e.exId),ws=e.sets.filter(s=>s.t!=='W');let best=ws[0];for(const s of ws)if(ex.ty==='w'?e1(s.kg,s.reps)>e1(best.kg,best.reps):(s.reps||s.sec||s.km)>(best.reps||best.sec||best.km))best=s;
    return `<div class="it" data-act="exInfo" data-id="${ex.id}">${thumb(ex)}<div class="grow">${esc(ex.n)}<small>${e.sets.length} Sätze${best?` · Bester: ${pvTxt(best,ex.ty).replace('×',' kg × ')}`:''}</small></div></div>`}).join('')}</div>
  <div class="row" style="margin-top:10px"><button class="grow" data-act="wDetail" data-id="${w.id}">Details</button><button class="grow" data-act="repeatW" data-id="${w.id}">Wiederholen</button></div></div>`}

VIEWS.history=()=>{$('#title').textContent='Verlauf';
  const ws=sorted();if(!ws.length)return '<div class="empty">Noch keine Trainings. Nach deinem ersten Workout siehst du hier Verlauf, Volumen und Rekorde.</div>';
  const now=new Date(),mon=new Date(now.getFullYear(),now.getMonth(),now.getDate()-((now.getDay()+6)%7)).getTime(),W=7*864e5;
  const weeks=[...Array(8)].map((_,k)=>{const a=mon-(7-k)*W;return ws.filter(w=>w.start>=a&&w.start<a+W).length});
  const mx=Math.max(1,...weeks),m30=ws.filter(w=>w.start>Date.now()-30*864e5);
  let streak=0;for(let k=7;k>=0&&weeks[k];k--)streak++;
  return `<div class="stats"><div class="stat"><b>${weeks[7]}</b><span>diese Woche</span></div><div class="stat"><b>${streakInfo().weeks} Wo.</b><span>Serie</span></div><div class="stat"><b>${vol(m30.reduce((a,w)=>a+wVol(w),0))}</b><span>Volumen 30 T.</span></div></div>
  <div class="card" style="margin-top:12px;padding-bottom:26px"><div class="sm mute">Trainings pro Woche</div><div class="bars">${weeks.map((c,k)=>`<div class="${c?'':'z'}" style="height:${c/mx*100}%"><span>${k===7?'jetzt':'-'+(7-k)}</span></div>`).join('')}</div></div>
  <button style="width:100%;margin-top:12px" data-act="openMRcur"><img class="ic" src="img/ic/trophy.png" alt="" style="width:22px;height:22px"> Monatsrückblick</button>
  <div class="sec">${ws.length} Trainings</div>${ws.map(wCard).join('')}`};

let exq='',exm='',exe='';
VIEWS.exercises=()=>{$('#title').textContent='Übungen';
  return `<input data-f="exq" value="${esc(exq)}" placeholder="Übung suchen …" aria-label="Suchen">
  <div class="filters"><select data-f="exe" aria-label="Gerät"><option value="">Alle Geräte</option>${EQUIP.map(e=>`<option ${e===exe?'selected':''}>${e}</option>`).join('')}</select>
  <select data-f="exm" aria-label="Muskel"><option value="">Alle Muskeln</option>${MUSCLES.map(e=>`<option ${e===exm?'selected':''}>${e}</option>`).join('')}</select></div>
  <button style="width:100%;margin-bottom:6px" data-act="newCustom">+ Eigene Übung / eigenes Gerät</button>
  <div class="list" id="exList">${exList()}</div>`};
function filt(q,e,m,all){q=NORM(q);return ALL().filter(x=>exHit(x,q)&&(!e||x.e===e)&&(!m||x.m===m)&&(all||!onlyMine()||avail(x)||x.id.startsWith('c_')))}
function exRow(x,act,sel){return `<div class="it ${sel?'sel':''}" data-act="${act}" data-id="${x.id}">${thumb(x)}<div class="grow">${esc(x.n)}<small>${esc(x.m)} · ${esc(x.e)}${x.id.startsWith('c_')?' · eigene':''}</small></div>${act==='pickToggle'?'<span class="tick">✓</span>':''}</div>`}
function exList(){const l=filt(exq,exe,exm),all=filt(exq,exe,exm,1).length,row=x=>exRow(x,'exInfo');return hiddenNote(all,l.length,'showAllEq')+((exq?l.map(row).join(''):grouped(l,row))||'<div class="empty">Nichts gefunden.</div>')}

VIEWS.settings=()=>{$('#title').textContent='Profil';const st=S.settings;if(offSt.have==null&&!offSt.busy)setTimeout(()=>offlineCount().then(drawOff),0);
  const tot=S.workouts.length,tv=S.workouts.reduce((a,w)=>a+wVol(w),0);
  const si=streakInfo(),wk=S.workouts.filter(w=>w.start>=weekStart());
  const pf=PROF(),bits=[pf.height&&pf.height+' cm',lastKg()&&fmt(lastKg(),1)+' kg',pf.age&&pf.age+' J.',pf.goal&&GOALS[pf.goal]].filter(Boolean).join(' · ');
  return `<div class="card row" data-act="editProfile" style="cursor:pointer;margin-bottom:12px"><span class="ico" style="width:52px;height:52px;font-size:22px;background:var(--red);color:#fff">${esc((pf.name||'?')[0].toUpperCase())}</span><div class="grow"><b style="font-size:19px">${esc(pf.name||'Profil einrichten')}</b><div class="sm mute">${esc(bits||'Name, Größe, Gewicht, Alter – freiwillig')}</div></div><span class="mute">✎</span></div>${CLOUD_ON()?(me?`<div class="card row" data-act="openAcct" style="cursor:pointer;margin:-4px 0 12px"><img class="ic" src="img/ic/backup.png" alt="" style="width:34px;height:34px"><div class="grow"><b>Angemeldet</b><div class="sm mute">${esc(me.email||'')} · ${syncErr?esc(syncErr):'Sicherung aktiv'}</div></div><span class="mute">›</span></div>`:`<button class="pri" style="width:100%;margin:-4px 0 12px;display:flex;align-items:center;justify-content:center;gap:8px" data-act="openAuth"><img class="ic" src="img/ic/backup.png" alt="" style="width:24px;height:24px"> Anmelden – Daten sichern</button>`):''}
  <div class="stats"><div class="stat"><b>${tot}</b><span>Trainings</span></div><div class="stat"><b><img class="ic" src="img/ic/flame.png" alt="" style="width:24px;height:24px"> ${si.weeks} Wo.</b><span>Serie</span></div><div class="stat"><b>${vol(tv)}</b><span>bewegt gesamt</span></div></div>
  <div class="card" style="margin-top:12px"><div class="row"><b class="grow">${wkMetric==='dur'?dur(wk.reduce((a,w)=>a+w.end-w.start,0)):wkMetric==='vol'?vol(wk.reduce((a,w)=>a+wVol(w),0)):wk.reduce((a,w)=>a+wReps(w),0)+' Wdh.'} diese Woche</b><span class="mute sm">letzte 12 Wochen</span></div>
  ${weekBars()}<div class="seg">${[['dur','Dauer'],['vol','Volumen'],['reps','Wiederholungen']].map(([k,l])=>`<button class="${wkMetric===k?'on':''}" data-act="wkMetric" data-k="${k}">${l}</button>`).join('')}</div></div>
  <div class="tiles"><button class="tile wide" data-act="openAch"><span style="display:flex;align-items:center;gap:10px"><img class="ic" src="img/ic/trophy.png" alt="" style="width:34px;height:34px">Erfolge</span><b>${Object.keys(S.ach||{}).length} / ${achData().length}</b></button><button class="tile" data-act="openStats"><img class="ic" src="img/ic/stats.png" alt="" style="width:30px;height:30px">Statistiken</button><button class="tile" data-act="openProgress"><img class="ic" src="img/ic/beforeafter.png" alt="" style="width:30px;height:30px">Fortschritt</button><button class="tile" data-act="openMeas"><img class="ic" src="img/ic/tape.png" alt="" style="width:30px;height:30px">Messungen</button><button class="tile" data-act="openCal"><img class="ic" src="img/ic/calendar.png" alt="" style="width:30px;height:30px">Kalender</button></div>
  <div class="sec">Einstellungen</div><div class="card">
  <label class="lbl">Studio</label><button style="width:100%;justify-content:space-between;display:flex;align-items:center" data-act="openGyms"><span>${S.settings.gym&&gymName(S.settings.gym)?esc(gymName(S.settings.gym)):'Studios verwalten'}</span><span class="mute">${GYMS().length} ›</span></button>
  <label class="lbl">Equipment</label><button style="width:100%;justify-content:space-between;display:flex;align-items:center" data-act="openEquip" data-id="${S.settings.gym||''}"><span>${OFF(S.settings.gym||null).length?`${EQUIP.length-OFF(S.settings.gym||null).length} von ${EQUIP.length} vorhanden`:'Alles vorhanden'}</span><span class="mute">›</span></button>
  <label class="lbl">Figur für die Muskelkarte</label><select data-f="sex"><option value="m" ${st.sex!=='w'?'selected':''}>Mann</option><option value="w" ${st.sex==='w'?'selected':''}>Frau</option></select>
  <label class="lbl">Tag für den wöchentlichen Check-in</label><select data-f="ciDay">${['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'].map((d,i)=>`<option value="${i+1}" ${+(st.ciDay||1)===i+1?'selected':''}>${d}</option>`).join('')}</select>
  <label class="row" style="gap:10px;margin:12px 0 4px"><input type="checkbox" data-f="feat" data-k="rest" ${on('rest')?'checked':''} style="width:24px;min-height:24px"> Pausen-Timer nach jedem Satz</label>
  <label class="lbl">Standard-Pause (Sekunden)</label><input data-f="setting" data-k="rest" inputmode="numeric" value="${st.rest}">
  <label class="row" style="gap:10px;margin:12px 0 4px"><input type="checkbox" data-f="feat" data-k="rir" ${on('rir')?'checked':''} style="width:24px;min-height:24px"> <span>Anstrengung pro Satz (RIR)<br><span class="sm mute">Wie viele Wdh. wären noch gegangen?</span></span></label>
  <label class="row" style="gap:10px;margin:12px 0 4px"><input type="checkbox" data-f="feat" data-k="wake" ${on('wake')?'checked':''} style="width:24px;min-height:24px"> Bildschirm im Workout anlassen</label>
  <label class="lbl">Steigerung Langhantel / Plate-Loaded / Multipresse (kg)</label><input data-f="setting" data-k="incBar" inputmode="decimal" value="${fmt(st.incBar)}">
  <label class="lbl">Steigerung Kurzhantel / Kettlebell (kg)</label><input data-f="setting" data-k="incDb" inputmode="decimal" value="${fmt(st.incDb)}">
  <label class="lbl">Steigerung Maschine / Kabelzug (kg)</label><input data-f="setting" data-k="incMa" inputmode="decimal" value="${fmt(st.incMa)}"></div>
  <div class="sec">Hantelfant weiterempfehlen</div><div class="card row"><img class="ic" src="img/ic/share.png" alt="" style="width:40px;height:40px"><div class="grow"><b>App teilen</b><div class="sm mute">Schick Freunden den Link – kostenlos, ohne App Store.</div></div><button class="pri" data-act="shareApp">Teilen</button></div>
  ${acctCard()}<div class="sec">Daten</div>${offCard()}<div class="card">
  <p class="sm mute" style="margin-top:0">${me?'Deine Daten werden automatisch in deinem Konto gesichert. Ein zusätzliches Backup als Datei geht trotzdem.':'Ohne Konto wird alles nur auf diesem Gerät gespeichert. Mach ab und zu ein Backup.'}</p>
  <div class="row"><button class="grow" data-act="openBackup"><img class="ic" src="img/ic/backup.png" alt="" style="width:20px;height:20px"> Backup erstellen</button><label class="grow" style="display:block"><input type="file" accept=".json,.csv,text/csv,application/json" data-f="importFile" hidden><span style="display:flex;align-items:center;justify-content:center;min-height:44px;background:var(--card2);border-radius:10px;font-weight:600;cursor:pointer">Backup / Hevy-CSV laden</span></label></div>
  <p class="sm mute">Von Hevy umziehen: In Hevy unter Profil → Einstellungen → Daten exportieren die CSV holen und hier laden.</p>
  <button class="danger" data-act="wipe">Alle Daten löschen</button></div>`};

/* ---------- Rendern & Timer ---------- */
function render(){const y=scrollY,same=render._v===view,ae=document.activeElement;render._v=view;if(ae&&ae!==document.body&&$('#main').contains(ae))ae.blur();$('#main').innerHTML=VIEWS[view]();if(same&&Math.abs(scrollY-y)>2)scrollTo(0,y);document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===view));$('#nav .mid').classList.toggle('live',!!S.active);wakeSync();$('#topx').innerHTML=S.active&&view==='train'?`<div style="text-align:right;line-height:1.1"><div class="clock" id="wtime">${clock((Date.now()-S.active.start)/1000)}</div><div class="mute sm" id="wsum">${actSummary()}</div></div>`:S.active&&view!=='home'?`<button class="pri" data-act="go" data-v="train">Workout <img class="ic" src="img/ic/stopwatch.png" alt="" style="width:18px;height:18px"></button>`:''}
let rest=null,ac=null;
function audio(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){}}
function beep(){try{vibrate();if(!ac)return;[0,.3,.6].forEach(d=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=880;o.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(.25,ac.currentTime+d);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d+.25);o.start(ac.currentTime+d);o.stop(ac.currentTime+d+.26)})}catch(e){}}
function vibrate(){try{navigator.vibrate&&navigator.vibrate([300,150,300])}catch(e){}}
function startRest(sec){if(!sec||!on('rest'))return;rest={end:Date.now()+sec*1000,total:sec};drawRest()}
function drawRest(){const el=$('#rest');if(!rest){el.hidden=true;return}const left=(rest.end-Date.now())/1000;
  if(left<=0){rest=null;el.hidden=true;{const k=$('#kbrest');if(k)k.textContent=''}beep();return}
  {const k=$('#kbrest');if(k)k.textContent='Pause '+clock(left)}el.hidden=false;el.innerHTML=`<span class="sm">Pause</span><span class="big">${clock(left)}</span><button data-act="restAdd" data-s="-15">−15</button><button data-act="restAdd" data-s="15">+15</button><button data-act="restSkip">Weiter</button><i style="width:${left/rest.total*100}%"></i>`}

/* ---------- Tastatur-Leiste (iPhone-Zahlenfeld hat kein "Fertig") ---------- */
(()=>{const bar=$('#kbar'),vv=window.visualViewport,touch=matchMedia('(pointer:coarse)').matches;
  const isTxt=el=>el&&el.matches&&el.matches('input:not([type=checkbox]):not([type=radio]):not([type=file]):not([type=range]),textarea');
  const fields=()=>[...document.querySelectorAll('#sheetCard input:not([type=checkbox]):not([type=file]),#sheetCard textarea')].length&&sheets.length?[...document.querySelectorAll('#sheetCard input:not([type=checkbox]):not([type=file]),#sheetCard textarea')]:[...document.querySelectorAll('#main input:not([type=checkbox]):not([type=file]):not([type=range]),#main textarea')].filter(e=>e.offsetParent);
  const place=()=>{if(bar.hidden)return;const h=bar.offsetHeight,top=vv?vv.offsetTop+vv.height-h:innerHeight-h;bar.style.transform=`translateY(${Math.max(0,top)}px)`};
  const upd=()=>{const el=document.activeElement,on=touch&&isTxt(el);document.body.classList.toggle('kb',on);bar.hidden=!on;
    if(on){const set=el.dataset.f==='set'&&S.active&&S.active.exercises[el.dataset.i]?.sets[el.dataset.j];$('#kbcheck').hidden=!set||set.done;requestAnimationFrame(place)}};
  document.addEventListener('focusin',()=>setTimeout(upd,0));document.addEventListener('focusout',()=>setTimeout(upd,60));
  if(vv){vv.addEventListener('resize',place);vv.addEventListener('scroll',place)}
  bar.addEventListener('pointerdown',e=>e.preventDefault());bar.addEventListener('mousedown',e=>e.preventDefault());
  bar.addEventListener('click',e=>{const b=e.target.closest('[data-kb]');if(!b)return;const el=document.activeElement,k=b.dataset.kb;
    if(k==='done'){el&&el.blur();return}
    if(k==='prev'||k==='next'){const f=fields(),i=f.indexOf(el),n=f[i+(k==='next'?1:-1)];if(n){n.focus({preventScroll:false});n.scrollIntoView({block:'center',behavior:'smooth'})}else el.blur();return}
    if(k==='check'&&el&&el.dataset.f==='set'){const{i,j}=el.dataset;el.blur();const s=S.active.exercises[i].sets[j];if(!s.done)ACT.check({i,j})}});
})();
setInterval(()=>{if(S.active){const t=$('#wtime');if(t)t.textContent=clock((Date.now()-S.active.start)/1000)}if(rest)drawRest()},1000);

