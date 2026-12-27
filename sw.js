const C='hantelfant-v71',IMGC='hantelfant-img',F=['./','index.html','manifest.json','css/app.css','js/daten.js','js/kern.js','js/auswertung.js','js/funktionen.js','js/werkzeuge.js','js/ansichten.js','js/aktionen.js','js/cloud.js','img/hantelfant-btn.png','favicon.png','apple-touch-icon.png','icon-192.png','icon-512.png','icon-maskable.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==IMGC).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==location.origin&&u.hostname!=='cdn.jsdelivr.net')return;
  // Bilder: sofort aus dem Speicher, im Hintergrund aktualisieren (Korrekturen kommen beim nächsten Öffnen an)
  if(u.origin===location.origin&&u.pathname.includes('/img/')){e.respondWith(caches.open(IMGC).then(async c=>{const hit=await c.match(e.request,{ignoreSearch:true});
    const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>hit);
    if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}));return}
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
