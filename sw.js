const C='alshalih-v109';const SHELL=['./','app.js','app.css','games-launch.js','manifest.webmanifest',...["fonts/ibm-plex-sans-arabic-latin-600-normal.woff2","fonts/ibm-plex-sans-arabic-latin-500-normal.woff2","fonts/ibm-plex-sans-arabic-arabic-500-normal.woff2","fonts/ibm-plex-sans-arabic-latin-400-normal.woff2","fonts/ibm-plex-sans-arabic-latin-700-normal.woff2","fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2","fonts/ibm-plex-sans-arabic-arabic-600-normal.woff2","fonts/ibm-plex-sans-arabic-arabic-700-normal.woff2"]];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// يفتح من الذاكرة فورًا، ويحدّث النسخة بالخلفية. التحديث الفعلي عبر زر التحديث (version.json).
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('version.json'))return;
e.respondWith(caches.open(C).then(async c=>{const nav=r.mode==='navigate'&&/\/(index\.html)?$/.test(u.pathname);const key=nav?'./':r;const hit=await c.match(key,{ignoreSearch:nav});const net=fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok)c.put(key,x.clone());return x}).catch(()=>hit);
// صفحة التجربة تُجلب من الشبكة أولًا (دائمًا أحدث نسخة)، والتطبيق نفسه من الذاكرة فورًا
if(r.mode==='navigate'&&!nav)return net.then(x=>x||hit);return hit||net}))});
// تنبيهات الجوال: تظهر حتى والتطبيق مقفل، والضغط عليها يفتح الإشعارات داخل التطبيق
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{d={title:'الشاليه',body:e.data?e.data.text():''}}
e.waitUntil(self.registration.showNotification(d.title||'الشاليه',{body:d.body||'',tag:d.tag,icon:'icons/icon-192.png',lang:'ar',dir:'rtl',data:{url:'./#notes'}})
.then(()=>self.registration.getNotifications()).then(l=>navigator.setAppBadge&&navigator.setAppBadge(Math.max(1,l.length))).catch(()=>{}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c){c.postMessage({t:'open-notes'});return c.focus()}}return self.clients.openWindow('./#notes')}))});