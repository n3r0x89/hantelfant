/* ---------- Geräte-Einstellungen, Erholung, Rekorde, Tipps ---------- */
const SETUP_EQ=['Maschine','Plate-Loaded','Kabelzug','Multipresse'];
const setupKey=exId=>((S.active&&S.active.gym)||S.settings.gym||'_')+'|'+exId;
const getSetup=exId=>(S.setup||{})[setupKey(exId)]||(S.setup||{})['_|'+exId]||'';
function recovery(){const now=Date.now(),r={};
  for(const w of S.workouts){const h=(now-(w.end||w.start))/36e5;if(h>96)continue;const ms=muscleSets([w]);
    for(const[m,n]of Object.entries(ms)){if(!MUSCLES.includes(m)||m==='Ganzkörper'||m==='Cardio')continue;const need=n>=10?72:n>=5?48:36,left=need-h;if(left>0&&(!r[m]||left>r[m].left))r[m]={left,need,n}}}
  return r}
let bodyMode='week';
function bodyRecImg(side,rec,cap){const g=S.settings.sex==='w'?'w':'m',b=BODY[g][side];
  return `<div><div class="bfig" style="aspect-ratio:${b.w}/${b.h}"><img src="img/body/${g}-${side}-base.png" alt="">${b.g.map(([n,f])=>{const x=rec[n];if(!x)return `<img src="img/body/${g}-${side}-${f}.png" style="opacity:.55;filter:hue-rotate(118deg) saturate(.9)" alt="">`;const p=x.left/x.need;return `<img src="img/body/${g}-${side}-${f}.png" style="opacity:${(.35+.65*p).toFixed(2)};${p<.5?'filter:hue-rotate(28deg) saturate(1.3)':''}" alt="">`}).join('')}</div><div class="cap">${cap}</div></div>`}
function recCard(){const rec=recovery(),tired=Object.entries(rec).sort((a,b)=>b[1].left-a[1].left);
  const fresh=['Brust','Rücken','Schultern','Quadrizeps','Beinbeuger','Gesäß','Bizeps','Trizeps','Bauch','Waden'].filter(m=>!rec[m]);
  return `<div class="body">${bodyRecImg('front',rec,'Vorne')}${bodyRecImg('back',rec,'Hinten')}</div>
  <div class="lg"><span><i style="background:#e5322d"></i>gerade belastet</span><span><i style="background:#f0a33a"></i>fast erholt</span><span><i style="background:#3cb46e"></i>erholt</span></div>
  ${tired.length?`<div class="sm" style="text-align:center">${tired.map(([m,x])=>`<span class="chip" style="margin:2px">${esc(m)} · noch ${Math.ceil(x.left)} h</span>`).join('')}</div>`:''}
  <div class="sm" style="text-align:center;margin-top:6px"><b>Bereit:</b> ${fresh.length?fresh.map(esc).join(', '):'–'}</div>`}
function balanceTip(){const ws=S.workouts.filter(w=>w.start>=Date.now()-14*864e5);if(ws.length<2)return '';const ms=muscleSets(ws);
  const MAJ=['Brust','Rücken','Schultern','Quadrizeps','Beinbeuger','Gesäß','Bizeps','Trizeps','Bauch'];
  const tot=MAJ.reduce((a,m)=>a+(ms[m]||0),0);if(tot<15)return '';
  const top=MAJ.slice().sort((a,b)=>(ms[b]||0)-(ms[a]||0))[0],mx=ms[top]||0;
  const push=(ms.Brust||0)+(ms.Schultern||0)*.5,pull=(ms['Rücken']||0),legs=(ms.Quadrizeps||0)+(ms.Beinbeuger||0)+(ms['Gesäß']||0);
  let low=MAJ.filter(m=>(ms[m]||0)<mx*.25).sort((a,b)=>(ms[a]||0)-(ms[b]||0)),msg='';
  if(legs<tot*.15){low=['Quadrizeps','Beinbeuger','Gesäß'].filter(m=>low.includes(m)||(ms[m]||0)<mx*.4);msg='Deine Beine kamen in den letzten zwei Wochen kaum dran.'}
  else if(push>pull*1.8&&pull<mx){low=['Rücken'];msg='Viel Drücken, wenig Ziehen – für gesunde Schultern lohnt sich mehr Rückentraining.'}
  else if(pull>push*1.8&&push<mx){low=['Brust','Schultern'];msg='Viel Ziehen, wenig Drücken.'}
  else if(low.length)msg=`Viel ${top}, aber kaum ${low.slice(0,3).join(', ')}.`;
  if(!msg||!low.length)return '';const key=low.join(',');if(S.settings.tipOff===key)return '';
  const used=new Set(S.workouts.flatMap(w=>w.exercises.map(e=>e.exId)));
  const ex=low.slice(0,2).flatMap(m=>ALL().filter(x=>x.m===m&&avail(x)&&x.ty==='w').sort((a,b)=>(used.has(b.id)-used.has(a.id))).slice(0,2));
  return `<div class="card" style="border-left:4px solid var(--yel)"><div class="row"><b class="grow">Tipp für dein Training</b><button class="ghost sm" data-act="tipOff" data-k="${esc(key)}" aria-label="Ausblenden">✕</button></div>
  <div class="sm" style="margin:4px 0 8px">${esc(msg)} Probier z. B.:</div><div class="list">${ex.map(sugRow).join('')}</div></div>`}
function prCheck(ae,s){const ex=EX(ae.exId);if(ex.ty!=='w')return;const kg=num(s.kg),r=num(s.reps);if(!kg||!r)return;
  let best=0,bkg=0;for(const w of S.workouts){const e=w.exercises.find(x=>x.exId===ae.exId);if(!e)continue;for(const x of e.sets){if(x.t==='W')continue;best=Math.max(best,e1(num(x.kg),num(x.reps)));bkg=Math.max(bkg,num(x.kg))}}
  if(!best)return;for(const x of ae.sets)if(x!==s&&x.done&&x.t!=='W'){best=Math.max(best,e1(num(x.kg),num(x.reps)));bkg=Math.max(bkg,num(x.kg))}
  const v=e1(kg,r);if(kg>bkg)toast(`<img class="ic" src="img/ic/trophy.png" alt="" style="width:22px;height:22px;vertical-align:-5px"> Neuer Rekord: ${fmt(kg)} kg bei ${esc(ex.n)}!`);
  else if(v>best+.05)toast(`<img class="ic" src="img/ic/trophy.png" alt="" style="width:22px;height:22px;vertical-align:-5px"> Neue Bestleistung: ${fmt(kg)} kg × ${r} (1RM ≈ ${fmt(v,1)} kg)`)}
const TIPS={
 'Bankdrücken':['Schulterblätter zusammen und nach unten ziehen, leichtes Hohlkreuz, Füße fest am Boden.','Stange kontrolliert zur unteren Brust senken, Ellbogen ca. 45–70° vom Körper.','Aus der Brust nach oben drücken, Handgelenke gerade über den Ellbogen.','Fehler: Po hebt ab, Ellbogen 90° seitlich, Stange springt von der Brust.'],
 'Brustpresse':['Sitz so einstellen, dass die Griffe auf Brusthöhe sind.','Schulterblätter am Polster lassen, Brust raus.','Drücken ohne die Ellbogen ganz durchzuschlagen, langsam zurück.','Fehler: Schultern rollen nach vorne, Rücken löst sich vom Polster.'],
 'Fliegende & Butterfly':['Ellbogen leicht gebeugt und fixiert – die Bewegung kommt aus der Schulter.','Weit öffnen bis zur leichten Dehnung in der Brust.','Arme vor der Brust zusammenführen und kurz anspannen.','Fehler: Arme strecken und beugen (wird zum Drücken), zu tief in die Dehnung.'],
 'Latzug':['Oberschenkel fest unter dem Polster, Oberkörper leicht zurückgelehnt.','Zuerst Schulterblätter nach unten ziehen, dann die Ellbogen Richtung Hüfte.','Stange/Griff bis zur oberen Brust, oben kontrolliert strecken.','Fehler: mit Schwung aus dem Oberkörper reißen, hinter den Nacken ziehen.'],
 'Rudern':['Rücken gerade, Brust raus, Schultern weg von den Ohren.','Ellbogen eng am Körper nach hinten ziehen, Schulterblätter zusammen.','Kurz halten, dann langsam strecken lassen bis zur Dehnung im Rücken.','Fehler: runder Rücken, Ziehen mit dem Bizeps, Oberkörper schwingt mit.'],
 'Klimmzüge':['Aus dem ruhigen Hang starten, Schulterblätter zuerst nach unten ziehen.','Kinn über die Stange, Ellbogen zur Hüfte.','Ganz kontrolliert bis in die gestreckte Position ablassen.','Fehler: Schwung mit den Beinen, halbe Wiederholungen.'],
 'Kreuzheben':['Stange über der Fußmitte, Schienbeine nah dran, Rücken neutral.','Bauch fest anspannen, aus den Beinen drücken, Stange nah am Körper.','Oben Hüfte strecken, nicht nach hinten überstrecken.','Fehler: runder Rücken, Stange weit weg vom Körper, Hüfte schießt zuerst hoch.'],
 'Kniebeugen':['Füße schulterbreit, Zehen leicht nach außen, Brust aufrecht.','Hüfte nach hinten-unten, Knie folgen den Zehen nach außen.','Mindestens bis Oberschenkel parallel, aus den Fersen hochdrücken.','Fehler: Knie fallen nach innen, Fersen heben ab, Rücken rundet.'],
 'Beinpresse':['Rücken und Po fest am Polster, Füße schulterbreit mittig auf der Platte.','Knie kontrolliert Richtung Brust beugen, ohne dass der Po abhebt.','Hochdrücken über die ganze Fußsohle, Knie nicht ganz durchstrecken.','Fehler: Po rollt ab, Knie fallen nach innen, Knie durchgedrückt.'],
 'Ausfallschritte & Split Squats':['Oberkörper aufrecht, großer Schritt.','Hinteres Knie Richtung Boden, vorderes Knie über dem Fuß.','Über die vordere Ferse zurückdrücken.','Fehler: vorderes Knie knickt nach innen, Schritt zu kurz.'],
 'Beinbeuger':['Knie auf Höhe des Drehpunkts der Maschine ausrichten.','Rolle knapp über der Ferse, Hüfte bleibt am Polster.','Ganz beugen, kurz halten, langsam zurück.','Fehler: Hüfte hebt ab, schnelles Zurückfallen lassen.'],
 'Beinstrecker':['Knie auf Höhe des Drehpunkts, Rolle vorne knapp über dem Fuß.','Beine strecken, oben kurz anspannen.','Langsam ablassen, nicht fallen lassen.','Fehler: Schwung, Po hebt vom Sitz ab.'],
 'Hip Thrust & Glute Bridge':['Schulterblätter an der Bank, Füße so, dass die Schienbeine oben senkrecht sind.','Hüfte hochdrücken bis Oberkörper und Oberschenkel eine Linie bilden.','Oben Po fest anspannen, Kinn leicht zur Brust.','Fehler: Hohlkreuz statt Hüftstreckung, Druck auf den Zehen.'],
 'Gesäß-Kickbacks':['Oberkörper stabil, Bauch fest.','Bein aus der Hüfte nach hinten strecken, nicht aus dem unteren Rücken.','Oben kurz halten, kontrolliert zurück.','Fehler: Hohlkreuz, Schwung.'],
 'Wadenheben':['Fußballen auf der Kante, Ferse tief in die Dehnung.','So hoch wie möglich auf die Zehen drücken, kurz halten.','Langsam wieder ganz nach unten.','Fehler: wippen statt voller Bewegung, Knie beugen.'],
 'Schulterdrücken':['Bauch und Po fest, kein starkes Hohlkreuz.','Griffe/Hanteln von Schulterhöhe senkrecht nach oben drücken.','Oben nicht ganz durchstrecken, kontrolliert zurück auf Kinnhöhe.','Fehler: Hohlkreuz, Ellbogen weit nach hinten.'],
 'Seitheben':['Leicht gebeugte Ellbogen, Schultern unten lassen.','Arme seitlich bis Schulterhöhe heben, Ellbogen führen.','Langsam absenken.','Fehler: Schwung, Schultern zu den Ohren hochziehen, zu schwer.'],
 'Frontheben':['Stabiler Stand, Bauch fest.','Arme gestreckt nach vorne bis Schulterhöhe.','Kontrolliert absenken.','Fehler: Schwung aus dem Rücken.'],
 'Reverse Fliegende & hintere Schulter':['Brust am Polster bzw. Oberkörper vorgebeugt und ruhig.','Arme weit nach außen-hinten führen, Ellbogen leicht gebeugt.','Kurz halten, langsam zurück.','Fehler: Schulterblätter zu stark zusammen (wird zu Rudern), zu viel Gewicht.'],
 'Shrugs':['Arme hängen gerade, Gewicht nah am Körper.','Schultern gerade nach oben zu den Ohren ziehen.','Oben halten, langsam senken.','Fehler: Schultern kreisen, Arme beugen.'],
 'Aufrechtes Rudern':['Griff etwa schulterbreit, Stange nah am Körper.','Ellbogen führen nach oben bis knapp Schulterhöhe.','Kontrolliert absenken.','Fehler: zu enger Griff, zu hoch ziehen (Schulter-Engpass).'],
 'Bizeps-Curls':['Ellbogen fest an der Seite, Oberkörper ruhig.','Gewicht hochcurlen, oben Bizeps anspannen.','Langsam ganz strecken.','Fehler: Schwung aus dem Rücken, Ellbogen wandern nach vorne.'],
 'Trizeps':['Oberarme fixiert, nur der Unterarm bewegt sich.','Ganz strecken und kurz anspannen.','Kontrolliert zurück bis ca. 90°.','Fehler: Ellbogen gehen auseinander, Schultern helfen mit.'],
 'Dips':['Schultern runter, Brust raus.','Absenken bis die Oberarme etwa parallel zum Boden sind.','Kräftig hochdrücken, oben nicht durchschlagen.','Fehler: zu tief (Schulterstress), Schultern rollen nach vorne.'],
 'Liegestütze':['Körper bildet eine gerade Linie, Bauch und Po fest.','Brust bis knapp über den Boden, Ellbogen ca. 45° zum Körper.','Kräftig hochdrücken.','Fehler: Hüfte hängt durch, Kopf nach unten.'],
 'Crunches & Sit-ups':['Unterer Rücken bleibt am Boden bzw. Polster.','Oberkörper einrollen, Rippen Richtung Becken.','Langsam zurück, Spannung halten.','Fehler: am Nacken ziehen, Schwung.'],
 'Bein- & Knieheben':['Ruhig hängen bzw. liegen, kein Schwung.','Becken einrollen, Beine bzw. Knie anheben.','Kontrolliert absenken.','Fehler: Schaukeln, nur aus der Hüfte statt mit Bauchspannung.'],
 'Plank & Stütz':['Ellbogen unter den Schultern, Körper gerade Linie.','Bauch und Po anspannen, ruhig weiteratmen.','Position halten.','Fehler: Hüfte hängt oder geht zu hoch.'],
 'Ab- & Adduktion':['Aufrecht sitzen bzw. stehen, Oberkörper ruhig.','Beine kontrolliert öffnen bzw. schließen.','Kurz halten, langsam zurück.','Fehler: Schwung, Oberkörper kippt mit.'],
 'Unterarme':['Unterarme aufgelegt bzw. fixiert.','Nur das Handgelenk bewegt sich.','Volle Bewegung, langsam.','Fehler: Schwung aus den Armen.'],
 'Ausdauergeräte':['Locker starten und 5 Minuten aufwärmen.','Gleichmäßiges Tempo, du solltest noch reden können (Grundlagenausdauer).','Für Intervalle kurze schnelle Phasen mit Pausen abwechseln.','Fehler: zu schnell starten, zu stark auf die Griffe stützen.']};
const TIPS_ID={'kettlebell-swings':['Bewegung kommt aus der Hüfte, nicht aus den Armen.','Hüfte explosiv nach vorn strecken, Glocke schwebt bis Brusthöhe.','Rücken bleibt neutral, Bauch fest.','Fehler: Kniebeuge statt Hüftbeuge, Arme ziehen mit.'],
'burpees':['Hände schulterbreit aufsetzen, Füße zurückspringen.','Brust zum Boden, Körper bleibt gespannt.','Füße zu den Händen springen und explosiv hochspringen.','Fehler: Hohlkreuz in der Liegestützposition.'],
'thrusters':['Frontkniebeuge mit Stange auf den Schultern.','Aus der Hocke explosiv hochdrücken und den Schwung nach oben nutzen.','Ellbogen vorne, Rücken gerade.','Fehler: Pause zwischen Kniebeuge und Drücken.'],
'dehnen':['Ruhig atmen, jede Position 20–40 Sekunden halten.','Nur bis zum angenehmen Zug dehnen.','Nicht wippen.','Fehler: Dehnen bis es schmerzt.'],
'aufwa-rmen':['5–10 Minuten locker in Schwung kommen.','Gelenke kreisen, leichte Sätze der ersten Übung.','Puls nur moderat erhöhen.','Fehler: Direkt mit dem Arbeitsgewicht starten.']};
const TIPS_M={'Ganzkörper':['Saubere Technik vor Tempo.','Bauch fest, Rücken neutral – bei jeder Wiederholung.','Bewegung kommt aus Beinen und Hüfte.','Fehler: Bei Ermüdung unsauber weitermachen.'],'Abduktoren':['Aufrecht sitzen bzw. stehen, Becken ruhig.','Beine kontrolliert nach außen drücken, kurz halten.','Langsam zurückführen, Gewicht nicht aufsetzen.','Fehler: Mit Schwung arbeiten oder Oberkörper kippen.'],'Adduktoren':['Aufrecht, Becken stabil.','Beine kontrolliert zusammendrücken, kurz halten.','Langsam öffnen bis zur angenehmen Dehnung.','Fehler: Gewicht zurückfallen lassen.'],'Brust':TIPS['Brustpresse'],'Rücken':TIPS['Rudern'],'Unterer Rücken':['Rücken neutral, Bauch fest.','Kontrolliert aus der Hüfte bewegen.','Oben nicht überstrecken.','Fehler: Schwung, Hohlkreuz am Ende.'],'Schultern':TIPS['Schulterdrücken'],'Bizeps':TIPS['Bizeps-Curls'],'Trizeps':TIPS['Trizeps'],'Quadrizeps':TIPS['Kniebeugen'],'Beinbeuger':['Hüfte bleibt stabil, Rücken neutral.','Kontrolliert bewegen, Spannung in der Oberschenkelrückseite spüren.','Langsam zurück.','Fehler: runder Rücken, Schwung.'],'Gesäß':TIPS['Hip Thrust & Glute Bridge'],'Bauch':TIPS['Crunches & Sit-ups'],'Waden':TIPS['Wadenheben'],'Unterarme':TIPS['Unterarme'],'Nacken':['Langsam und mit wenig Gewicht beginnen.','Nur den Kopf bzw. die Schultern bewegen.','Volle, kontrollierte Bewegung.','Fehler: zu schwer, ruckartig.'],'Cardio':TIPS['Ausdauergeräte']};
function tipsFor(ex){const t=TIPS_ID[ex.id]||TIPS[famOf(ex)]||TIPS_M[ex.m];if(!t)return '';const f=t.at(-1);
  return `<div class="card" style="margin-top:12px"><b>So geht's richtig</b><ol class="sm" style="margin:6px 0 6px 18px;padding:0">${t.slice(0,-1).map(x=>`<li style="margin:3px 0">${esc(x)}</li>`).join('')}</ol><div class="sm" style="color:var(--yel)">${esc(f.replace(/^Fehler: /,'Häufige Fehler: '))}</div></div>`}

/* Zusammengeführte Übungen: alte ID → neue ID (alte Daten werden automatisch umgehängt) */
const ALIAS={'rudermaschine':'rudern-am-gera-t','beinpresse-45':'beinpresse'};
const EX=id=>MAP[id]||(ALIAS[id]&&MAP[ALIAS[id]])||{id,n:id,m:'?',e:'Sonstiges',ty:'w'};
const ALL=()=>BASE.concat(S.custom).sort((a,b)=>a.n.localeCompare(b.n,'de'));
const sorted=()=>[...S.workouts].sort((a,b)=>b.start-a.start);

/* ---------- Analyse ---------- */
function lastSession(exId,gym=pendingGym||(S.active&&S.active.gym)){let any=null;for(const w of sorted()){const e=w.exercises.find(x=>x.exId===exId);if(e){if(!gym||w.gym===gym)return{w,e};if(!any)any={w,e}}}return any}
function incFor(ex){return['Kurzhantel','Kettlebell'].includes(ex.e)?S.settings.incDb:['Maschine','Kabelzug'].includes(ex.e)?S.settings.incMa:S.settings.incBar}
function suggest(ae){
  const ex=EX(ae.exId);if(ex.ty!=='w')return null;
  const L=lastSession(ae.exId);if(!L)return null;
  const work=L.e.sets.filter(s=>s.t!=='W'&&s.kg>0&&s.reps>0);if(!work.length)return null;
  const min=ae.rmin||8,max=ae.rmax||12,top=Math.max(...work.map(s=>s.kg)),ts=work.filter(s=>s.kg===top),best=Math.max(...ts.map(s=>s.reps)),inc=incFor(ex);
  if(ts.every(s=>s.reps>=max))return{kg:r25(top+inc),reps:min,up:1,why:`Letztes Mal alle Sätze ≥ ${max} Wdh. → +${fmt(inc)} kg`};
  const rr=ts.map(s=>s.rir===undefined||s.rir===''?null:parseInt(s.rir));
  if(rr.every(x=>x!==null&&x>=3)&&best>=min)return{kg:r25(top+inc),reps:min,up:1,why:`Zuletzt noch 3+ Wdh. in Reserve → +${fmt(inc)} kg`};
  if(rr.some(x=>x===0)&&best<min)return{kg:top,reps:min,why:'Zuletzt bis zum Muskelversagen und unter Ziel → Gewicht halten'};
  if(best<min-2)return{kg:r25(top*.9),reps:min,why:'Zuletzt deutlich unter Ziel → 10 % leichter'};
  return{kg:top,reps:Math.min(max,Math.max(min,best+1)),why:`Gleiches Gewicht, Ziel ${min}–${max} Wdh.`};
}
function exStats(exId,ws=S.workouts){
  const r={kg:0,e1:0,reps:0,vol:0,sec:0,km:0,pts:[]};
  for(const w of [...ws].sort((a,b)=>a.start-b.start)){const e=w.exercises.find(x=>x.exId===exId);if(!e)continue;let b=0;
    for(const s of e.sets){if(s.t==='W')continue;
      if(s.kg>r.kg)r.kg=s.kg;const v=e1(s.kg||0,s.reps||0);if(v>r.e1)r.e1=v;if((s.reps||0)>r.reps)r.reps=s.reps;
      if((s.kg||0)*(s.reps||0)>r.vol)r.vol=s.kg*s.reps;if((s.sec||0)>r.sec)r.sec=s.sec;if((s.km||0)>r.km)r.km=s.km;
      const m=EX(exId).ty==='w'?v:EX(exId).ty==='t'?s.sec||0:EX(exId).ty==='c'?s.km||s.min||0:s.reps||0;if(m>b)b=m}
    if(b)r.pts.push({t:w.start,v:b})}
  return r}
const wVol=w=>w.exercises.reduce((a,e)=>a+e.sets.reduce((b,s)=>b+(s.t==='W'?0:(s.kg||0)*(s.reps||0)),0),0);
const wSets=w=>w.exercises.reduce((a,e)=>a+e.sets.length,0);


/* ---------- Muskelkarte (Woche ab Montag) ---------- */
const SEC={Brust:{Trizeps:.5,Schultern:.5},Rücken:{Bizeps:.5,Nacken:.3},Schultern:{Trizeps:.3},Quadrizeps:{Gesäß:.5},Beinbeuger:{Gesäß:.5},Gesäß:{Beinbeuger:.5},'Unterer Rücken':{Gesäß:.3,Beinbeuger:.3},Ganzkörper:{Quadrizeps:1,Gesäß:1,Schultern:.5,Rücken:.5},Cardio:{Quadrizeps:.5,Waden:.5}};
function weekStart(){const n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate()-((n.getDay()+6)%7)).getTime()}
function muscleSets(ws){const r={};const add=(m,v)=>{r[m]=(r[m]||0)+v};
  for(const w of ws)for(const e of w.exercises){const m=EX(e.exId).m,n=e.sets.filter(s=>s.t!=='W').length;if(!n)continue;
    if(!['Ganzkörper','Cardio'].includes(m))add(m,n);for(const[k,v]of Object.entries(SEC[m]||{}))add(k,n*v)}
  return r}
const LV=[0,1,4,8,12],lvOf=v=>v>=12?4:v>=8?3:v>=4?2:v>0?1:0;
const LVC=['#c9c6c0','color-mix(in srgb,#ef5a45 35%,#c9c6c0)','color-mix(in srgb,#ef5a45 60%,#c9c6c0)','color-mix(in srgb,#ef5a45 82%,#c9c6c0)','#ef5a45'];
/* Formen: [Muskel, SVG-Element] – linke Körperhälfte, wird gespiegelt; 'c' = Mitte */
const FRONT=[['Nacken','<path d="M52 31 L40 39 L54 37Z"/>'],['Schultern','<ellipse cx="35" cy="46" rx="8.5" ry="9.5"/>'],['Brust','<path d="M59 39 L44 41 Q38 51 44 59 Q52 63 59 59Z"/>'],
 ['Bizeps','<ellipse cx="31" cy="66" rx="5.5" ry="11"/>'],['Unterarme','<ellipse cx="27" cy="91" rx="4.6" ry="13" transform="rotate(8 27 91)"/>'],['Bauch','<path d="M44 63 Q41 80 45 98 L50 100 L50 64Z"/>'],
 ['Abduktoren','<ellipse cx="42" cy="110" rx="4.5" ry="8"/>'],['Quadrizeps','<ellipse cx="49" cy="136" rx="8.5" ry="23"/>'],['Adduktoren','<ellipse cx="56.5" cy="123" rx="3" ry="12"/>'],['Waden','<ellipse cx="47.5" cy="183" rx="4.5" ry="15"/>']];
const FRONT_C=[['Bauch','<rect x="52" y="62" width="16" height="38" rx="5"/>']];
const BACK=[['Schultern','<ellipse cx="35" cy="46" rx="8.5" ry="9.5"/>'],['Rücken','<path d="M57 48 L43 50 Q40 70 50 86 L57 80Z"/>'],['Trizeps','<ellipse cx="31" cy="66" rx="5.5" ry="11"/>'],
 ['Unterarme','<ellipse cx="27" cy="91" rx="4.6" ry="13" transform="rotate(8 27 91)"/>'],['Abduktoren','<ellipse cx="43" cy="101" rx="4" ry="6"/>'],['Gesäß','<ellipse cx="51.5" cy="110" rx="8.5" ry="10"/>'],
 ['Beinbeuger','<ellipse cx="50" cy="141" rx="8" ry="20"/>'],['Waden','<ellipse cx="50" cy="181" rx="7" ry="14"/>']];
const BACK_C=[['Nacken','<path d="M60 29 L43 41 L60 60 L77 41Z"/>'],['Unterer Rücken','<rect x="52" y="80" width="16" height="18" rx="4"/>']];
const SKEL='<circle cx="60" cy="16" r="11"/><rect x="55" y="25" width="10" height="8" rx="3"/>';
const SKEL_L='<circle cx="24" cy="108" r="4"/><ellipse cx="49" cy="203" rx="5" ry="4"/><polyline points="35,44 30,76 25,104" fill="none" stroke="var(--mb)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><polyline points="51,104 49.5,160 49,198" fill="none" stroke="var(--mb)" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>';
const TORSO='<path d="M46 34 Q36 36 34 46 L40 60 Q38 80 40 100 Q44 112 60 112 Q76 112 80 100 Q82 80 80 60 L86 46 Q84 36 74 34Z"/>';
function bodySvg(shapes,center,ms,cap){const f=m=>LVC[lvOf(ms[m]||0)];
  const g=shapes.map(([m,s])=>s.replace(/^<(\w+)/,`<$1 fill="${f(m)}"`)).join('');
  return `<div><svg viewBox="10 2 100 210" role="img" aria-label="${cap}"><g fill="var(--mb)">${SKEL}${TORSO}${SKEL_L}<g transform="translate(120,0) scale(-1,1)">${SKEL_L}</g></g>${center.map(([m,s])=>s.replace(/^<(\w+)/,`<$1 fill="${f(m)}"`)).join('')}${g}<g transform="translate(120,0) scale(-1,1)">${g}</g></svg><div class="cap">${cap}</div></div>`}
const BODY={"m": {"front": {"w": 295, "h": 480, "g": [["Abduktoren", "abduktoren"], ["Adduktoren", "adduktoren"], ["Bauch", "bauch"], ["Bizeps", "bizeps"], ["Brust", "brust"], ["Nacken", "nacken"], ["Quadrizeps", "quadrizeps"], ["Schultern", "schultern"], ["Unterarme", "unterarme"], ["Waden", "waden"]]}, "back": {"w": 293, "h": 480, "g": [["Abduktoren", "abduktoren"], ["Beinbeuger", "beinbeuger"], ["Gesäß", "gesa"], ["Nacken", "nacken"], ["Rücken", "rucken"], ["Schultern", "schultern"], ["Trizeps", "trizeps"], ["Unterarme", "unterarme"], ["Unterer Rücken", "unterer-rucken"], ["Waden", "waden"]]}}, "w": {"front": {"w": 262, "h": 480, "g": [["Abduktoren", "abduktoren"], ["Adduktoren", "adduktoren"], ["Bauch", "bauch"], ["Bizeps", "bizeps"], ["Brust", "brust"], ["Nacken", "nacken"], ["Quadrizeps", "quadrizeps"], ["Schultern", "schultern"], ["Unterarme", "unterarme"], ["Waden", "waden"]]}, "back": {"w": 259, "h": 480, "g": [["Abduktoren", "abduktoren"], ["Beinbeuger", "beinbeuger"], ["Gesäß", "gesa"], ["Nacken", "nacken"], ["Rücken", "rucken"], ["Schultern", "schultern"], ["Trizeps", "trizeps"], ["Unterarme", "unterarme"], ["Unterer Rücken", "unterer-rucken"], ["Waden", "waden"]]}}},OP=[0,.35,.6,.82,1];
function bodyImg(side,ms,cap){const g=S.settings.sex==='w'?'w':'m',b=BODY[g][side];
  return `<div><div class="bfig" style="aspect-ratio:${b.w}/${b.h}"><img src="img/body/${g}-${side}-base.png" alt="">${b.g.map(([n,f])=>{const l=lvOf(ms[n]||0);return l?`<img src="img/body/${g}-${side}-${f}.png" style="opacity:${OP[l]}" alt="">`:''}).join('')}</div><div class="cap">${cap}</div></div>`}
function bodyCard(sh){const ws=S.workouts.filter(w=>w.start>=weekStart()),ms=muscleSets(ws);
  const top=Object.entries(ms).filter(([m])=>MUSCLES.includes(m)&&m!=='Ganzkörper'&&m!=='Cardio').sort((a,b)=>b[1]-a[1]);
  const tabs=`<div class="row" style="gap:6px;margin-bottom:8px"><button class="${bodyMode==='week'?'pri':'ghost'} grow" style="min-height:36px" data-act="bodyMode" data-m="week">Diese Woche</button><button class="${bodyMode==='rec'?'pri':'ghost'} grow" style="min-height:36px" data-act="bodyMode" data-m="rec">Erholung</button></div>`;
  if(bodyMode==='rec'&&!sh)return `<div class="card">${tabs}${recCard()}</div>`;
  return `<div class="card">${sh?'':tabs}<div><b>Muskeln diese Woche</b><div class="mute sm">seit Mo., ${new Date(weekStart()).toLocaleDateString('de-DE',{day:'2-digit',month:'2-digit'})} · ${ws.length} Training${ws.length===1?'':'s'}</div></div>
  <div class="body">${bodyImg('front',ms,'Vorne')}${bodyImg('back',ms,'Hinten')}</div>
  <div class="lg"><span><i style="background:${LVC[1]}"></i>1–3</span><span><i style="background:${LVC[2]}"></i>4–7</span><span><i style="background:${LVC[3]}"></i>8–11</span><span><i style="background:${LVC[4]}"></i>12+ Sätze</span></div>
  ${top.length?`<div class="sm" style="text-align:center">${top.map(([m,v])=>`<span class="chip" style="margin:2px">${esc(m)} ${Math.round(v)}</span>`).join('')}</div>`:'<div class="sm mute" style="text-align:center">Noch kein Training diese Woche – leg los!</div>'}</div>`}

/* ---------- Routinen teilen ---------- */
const b64e=s=>btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const b64d=s=>new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)));
function routineCode(r){const cus=[...new Set(r.items.map(i=>i.exId).filter(id=>id.startsWith('c_')))].map(id=>MAP[id]).filter(Boolean);
  return b64e(JSON.stringify({v:1,n:r.name,i:r.items.map(i=>[i.exId,i.sets,i.rmin,i.rmax,i.rest]),c:cus}))}
function routineLink(r){return location.origin+location.pathname+'#r='+routineCode(r)}
function parseRoutine(txt){const m=String(txt).trim().match(/(?:#r=)?([A-Za-z0-9_-]{20,})\s*$/);if(!m)throw 0;const d=JSON.parse(b64d(m[1]));if(!d.n||!Array.isArray(d.i))throw 0;return d}
let incoming=null;
function showIncoming(d){incoming=d;openSheet(()=>`${head('Routine empfangen')}<h3>${esc(d.n)}</h3><div class="list" style="margin:8px 0 14px">${d.i.map(([id,s,a,b])=>{const x=MAP[id]||(d.c||[]).find(c=>c.id===id)||{id,n:id,m:'',e:'Sonstiges'};return `<div class="it" style="cursor:default">${thumb(x)}<div class="grow">${esc(x.n)}<small>${s} Sätze · ${a}–${b} Wdh.</small></div></div>`}).join('')}</div>
  <button class="pri" style="width:100%" data-act="acceptRoutine">Zu meinen Routinen hinzufügen</button>`)}
function checkHash(){const m=location.hash.match(/^#r=(.+)$/);if(!m)return;try{showIncoming(parseRoutine(m[1]))}catch(e){info('Der Routine-Link ist ungültig oder unvollständig.')}
  try{history.replaceState(null,'',location.pathname)}catch(e){}}
window.addEventListener('hashchange',checkHash);

