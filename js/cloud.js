/* ---------- Konto & Cloud-Sync (Supabase) ---------- */
const CLOUD={url:'https://lewiuwealwiyhfjqacep.supabase.co',key:'sb_publishable_Dln3pqedRi9RCxMtnveZDg_kEEAUsko'};
const CLOUD_ON=()=>!!(CLOUD.url&&CLOUD.key);
const SYNCK='hantelfant.sync';
var SM=(()=>{try{return JSON.parse(localStorage.getItem(SYNCK))||{}}catch(e){return{}}})();
const smSave=()=>{try{localStorage.setItem(SYNCK,JSON.stringify(SM))}catch(e){}};
var sb=null,me=null,syncT=null,syncing=false,syncErr="",authMode="in",authMsg="";
function loadSb(){if(sb)return Promise.resolve(sb);return new Promise((res,rej)=>{const go=()=>{try{sb=window.supabase.createClient(CLOUD.url,CLOUD.key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,flowType:'pkce',storageKey:'hantelfant.auth'}});res(sb)}catch(e){rej(e)}};
  if(window.supabase)return go();const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.0/dist/umd/supabase.js';s.onload=go;s.onerror=()=>rej(new Error('Keine Verbindung'));document.head.appendChild(s)})}
const cloudDoc=()=>{const d={...S,active:null,settings:{...S.settings}};delete d.settings.aiKey;delete d.settings.lastBackup;return d};
function adopt(d,keepActive){const act=S.active,dev={lastBackup:S.settings.lastBackup};S=d;S.settings={...DEF,...S.settings,...dev};S.active=keepActive?act:null;
  for(const k of['custom','routines','workouts'])S[k]=S[k]||[];reMap();migrateAlias();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}memCopy=S}
function mergeDocs(a,b){const o={...b,...a,settings:{...b.settings,...a.settings},profile:{...(b.profile||{}),...(a.profile||{})},ach:{...(b.ach||{}),...(a.ach||{})},wplan:a.wplan||b.wplan};
  for(const k of['custom','routines','workouts','measures','checkins','gyms']){const m=new Map();for(const x of(b[k]||[]))m.set(x.id,x);for(const x of(a[k]||[]))m.set(x.id,x);o[k]=[...m.values()]}
  o.workouts.sort((x,y)=>x.start-y.start);o.mt=Math.max(a.mt||0,b.mt||0);return o}
function cloudTouch(){if(!me)return;SM.dirty=1;smSave();clearTimeout(syncT);syncT=setTimeout(()=>cloudSync(),2500)}
async function cloudSync(){if(!me||syncing)return;if(!navigator.onLine){syncErr='Offline – wird nachgeholt';return}syncing=true;syncErr='';
  try{const {data:row,error}=await sb.from('hf_data').select('data,mt').eq('user_id',me.id).maybeSingle();if(error)throw error;
    let changed=false;
    if(row&&row.mt>(SM.base||0)){if(SM.dirty){adopt(mergeDocs(S,row.data),true);S.mt=Date.now()}else{adopt(row.data,true);SM.base=row.mt;changed=true}}
    if(SM.dirty||!row){S.mt=S.mt||Date.now();const {error:e2}=await sb.from('hf_data').upsert({user_id:me.id,data:cloudDoc(),mt:S.mt});if(e2)throw e2;SM.base=S.mt;SM.dirty=0;changed=true}
    SM.last=Date.now();smSave();if(changed){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
    await photoSync();if(changed&&!S.active)render()}
  catch(e){syncErr='Sync fehlgeschlagen: '+(e.message||e)}finally{syncing=false;if(sheets.length&&sheets.at(-1)===acctSheet)drawSheet()}}
async function photoSync(){const up=new Set(SM.up||[]),bk=sb.storage.from('hf-photos');
  for(const c of(S.checkins||[])){if(!c.photo)continue;const p=`${me.id}/${c.id}.jpg`;let b=await idb.get(c.id).catch(()=>null);
    if(b&&!up.has(c.id)){const {error}=await bk.upload(p,b,{upsert:true,contentType:b.type||'image/jpeg'});if(!error)up.add(c.id)}
    else if(!b){const {data}=await bk.download(p);if(data){await idb.put(c.id,data);up.add(c.id)}}}
  SM.up=[...up];smSave()}
async function onLogin(user){const first=!SM.uid,other=SM.uid&&SM.uid!==user.id;me=user;
  if(other||first){const {data:row}=await sb.from('hf_data').select('data,mt').eq('user_id',user.id).maybeSingle();
    const empty=!S.workouts.length&&S.routines.every(r=>/Beispiel/.test(r.name));
    if(row){if(other||empty)adopt(row.data,false);else{adopt(mergeDocs(S,row.data),false);SM.dirty=1}SM.base=other||empty?row.mt:0}
    else if(other){adopt({v:1,custom:[],routines:[],workouts:[],settings:{...DEF}},false);SM.dirty=1}else SM.dirty=1;
    SM.uid=user.id;SM.up=[];smSave();if(row)PROF().done=1;}
  sheets=sheets.filter(f=>f!==authSheet);await cloudSync();sheets=[];drawSheet();render()}
async function cloudInit(){if(!CLOUD_ON())return;const back=/[?&]code=/.test(location.search);if(!SM.uid&&!back)return;
  try{await loadSb();sb.auth.onAuthStateChange((ev,s)=>{if(ev==='PASSWORD_RECOVERY')setTimeout(()=>openSheet(pwSheet));if(ev==='SIGNED_OUT'){me=null;render()}});
    const {data}=await sb.auth.getSession();if(back)history.replaceState(null,'',location.pathname+location.hash);
    if(data.session){if(data.session.user.id!==SM.uid)await onLogin(data.session.user);else{me=data.session.user;cloudSync()}}}catch(e){syncErr='Keine Verbindung zur Cloud'}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&me)cloudSync()});
window.addEventListener('online',()=>{if(me)cloudSync()});
const RURL=()=>location.origin+location.pathname;
function authSheet(){const up=authMode==='up';return `${head(up?'Konto erstellen':'Anmelden')}<p class="sm mute" style="margin-top:0">Mit einem Konto werden Trainings, Routinen und Fotos automatisch gesichert und auf allen deinen Geräten abgeglichen.</p>
  <button style="width:100%;display:flex;align-items:center;justify-content:center;gap:10px;background:#fff;color:#1f1f1f" data-act="authGoogle"><svg width="20" height="20" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg> Mit Google ${up?'registrieren':'anmelden'}</button>
  <div class="sm mute" style="text-align:center;margin:12px 0 4px">oder mit E-Mail</div>
  <label class="lbl">E-Mail</label><input id="au_mail" type="email" autocomplete="email" inputmode="email" value="${esc(SM.mail||'')}">
  <label class="lbl">Passwort${up?' (mind. 8 Zeichen)':''}</label><input id="au_pw" type="password" autocomplete="${up?'new-password':'current-password'}">
  ${authMsg?`<p class="sm" style="color:var(--yel)">${esc(authMsg)}</p>`:''}
  <button class="pri" style="width:100%;margin-top:12px" data-act="authMail">${up?'Konto erstellen':'Anmelden'}</button>
  <div class="row" style="margin-top:8px"><button class="ghost grow" data-act="authMode">${up?'Ich habe schon ein Konto':'Neues Konto erstellen'}</button>${up?'':'<button class="ghost grow" data-act="authReset">Passwort vergessen</button>'}</div>`}
function pwSheet(){return `${head('Neues Passwort')}<label class="lbl">Neues Passwort (mind. 8 Zeichen)</label><input id="au_new" type="password" autocomplete="new-password"><button class="pri" style="width:100%;margin-top:12px" data-act="authNewPw">Speichern</button>`}
function acctSheet(){if(!me)return `${head('Mein Konto')}<p class="mute">Nicht angemeldet.</p>`;const t=SM.last?new Date(SM.last).toLocaleString('de-DE',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}):'–';
  return `${head('Mein Konto')}<div class="card"><div class="sm mute">Angemeldet als</div><b>${esc(me.email||'')}</b><div class="sm mute" style="margin-top:8px">${syncing?'Synchronisiere …':syncErr?esc(syncErr):'Zuletzt synchronisiert: '+t}</div></div>
  <button style="width:100%;margin-top:8px" data-act="syncNow">Jetzt synchronisieren</button>
  <button style="width:100%;margin-top:8px" data-act="authOut">Abmelden</button>
  <button class="ghost danger" style="width:100%;margin-top:8px" data-act="cloudDel">Cloud-Daten löschen</button>
  <p class="sm mute">Deine Daten werden verschlüsselt übertragen und in deinem Konto gespeichert. Nur du hast Zugriff darauf.</p>`}
function acctCard(){if(!CLOUD_ON())return '';return `<div class="sec">Konto</div><div class="card">${me?`<div class="row" data-act="openAcct" style="cursor:pointer"><img class="ic" src="img/ic/backup.png" alt="" style="width:36px;height:36px"><div class="grow"><b>${esc(me.email||'Angemeldet')}</b><div class="sm mute">${syncErr?esc(syncErr):'Automatische Sicherung aktiv'}</div></div><span class="mute">›</span></div>`
  :`<p class="sm mute" style="margin-top:0">Melde dich an, damit deine Daten automatisch gesichert und auf allen Geräten verfügbar sind.</p><button class="pri" style="width:100%" data-act="openAuth">Anmelden oder Konto erstellen</button>`}</div>`}
const AUTH_ERR=m=>/Invalid login/i.test(m)?'E-Mail oder Passwort falsch.':/not confirmed/i.test(m)?'Bitte bestätige zuerst deine E-Mail-Adresse (Link im Postfach).':/already registered/i.test(m)?'Für diese E-Mail gibt es schon ein Konto – bitte anmelden.':/at least/i.test(m)?'Das Passwort ist zu kurz (mind. 8 Zeichen).':/rate limit/i.test(m)?'Zu viele Versuche – bitte kurz warten.':m;
Object.assign(ACT,{
  shareApp:async()=>{const url='https://n3r0x89.github.io/hantelfant/',text='Ich tracke mein Training mit Hantelfant 🐘💪 – kostenlos und ohne Werbung. Link öffnen und über „Teilen → Zum Home-Bildschirm“ (iPhone) bzw. „App installieren“ (Android) wie eine App speichern:';
    if(navigator.share){try{await navigator.share({title:'Hantelfant – Trainings-App',text,url})}catch(e){}return}
    try{await navigator.clipboard.writeText(text+' '+url);info('Link kopiert – füge ihn einfach in WhatsApp, eine SMS oder Mail ein.')}catch(e){info('Teile diesen Link: '+url)}},
  openAuth:async()=>{authMsg='';try{await loadSb();openSheet(authSheet)}catch(e){info('Keine Internetverbindung – Anmeldung gerade nicht möglich.')}},
  openAcct:()=>openSheet(acctSheet),
  authMode:()=>{authMode=authMode==='up'?'in':'up';authMsg='';drawSheet()},
  authGoogle:async()=>{const {error}=await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:RURL()}});if(error){authMsg=AUTH_ERR(error.message);drawSheet()}},
  authMail:async()=>{const mail=$('#au_mail').value.trim(),pw=$('#au_pw').value;SM.mail=mail;smSave();if(!mail||!pw){authMsg='Bitte E-Mail und Passwort eingeben.';return drawSheet()}
    authMsg='Einen Moment …';drawSheet();
    if(authMode==='up'){const {data,error}=await sb.auth.signUp({email:mail,password:pw,options:{emailRedirectTo:RURL()}});if(error){authMsg=AUTH_ERR(error.message);return drawSheet()}
      if(data.session)return onLogin(data.user);authMode='in';authMsg='Fast geschafft! Wir haben dir eine E-Mail geschickt – tipp auf den Link darin, danach kannst du dich hier anmelden.';return drawSheet()}
    const {data,error}=await sb.auth.signInWithPassword({email:mail,password:pw});if(error){authMsg=AUTH_ERR(error.message);return drawSheet()}onLogin(data.user)},
  authReset:async()=>{const mail=$('#au_mail').value.trim();if(!mail){authMsg='Gib zuerst deine E-Mail-Adresse ein.';return drawSheet()}SM.mail=mail;smSave();
    const {error}=await sb.auth.resetPasswordForEmail(mail,{redirectTo:RURL()});authMsg=error?AUTH_ERR(error.message):'Link zum Zurücksetzen ist unterwegs – schau in dein Postfach.';drawSheet()},
  authNewPw:async()=>{const {error}=await sb.auth.updateUser({password:$('#au_new').value});if(error)return info(AUTH_ERR(error.message));closeSheet();info('Passwort geändert.')},
  syncNow:async()=>{const p=cloudSync();drawSheet();await p},
  authOut:()=>ask('Abmelden? Deine Daten bleiben in der Cloud gesichert.','Abmelden',async()=>{sheets=[];drawSheet();await cloudSync();await sb.auth.signOut();me=null;
    ask('Daten auch von diesem Gerät entfernen? (Sinnvoll, wenn sich hier jemand anderes anmelden soll.)','Entfernen',()=>{SM={};smSave();adopt({v:1,custom:[],routines:[],workouts:[],settings:{...DEF}},false);render()});render()}),
  cloudDel:()=>ask('Alle Cloud-Daten dieses Kontos löschen? Die Daten auf diesem Gerät bleiben erhalten.','Löschen',async()=>{const ids=(S.checkins||[]).filter(c=>c.photo).map(c=>`${me.id}/${c.id}.jpg`);
    sheets=[];drawSheet();if(ids.length)await sb.storage.from('hf-photos').remove(ids);await sb.from('hf_data').delete().eq('user_id',me.id);await sb.auth.signOut();me=null;SM={};smSave();render();info('Cloud-Daten gelöscht und abgemeldet.')})
});

relink();
achCheck();
render();
checkHash();
cloudInit();
if(!PROF().done&&!location.hash)openSheet(()=>profForm(true));
try{if('serviceWorker' in navigator&&location.protocol==='https:'&&!location.hostname.endsWith('claude.ai')&&!location.hostname.includes('claudeusercontent'))navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}
