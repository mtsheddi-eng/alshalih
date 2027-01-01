const C='alshalih-2027-01-01T13:11:08.781Z',KEEP=[C,'alshalih-photos'];const SHELL=['./','app.js','app.css','manifest.webmanifest',...["fonts/ruqaa-ar.woff2","fonts/readex-ar.woff2","fonts/readex-la.woff2"]];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>!KEEP.includes(x)).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// يفتح من الذاكرة فورًا. التحديث عبر إصدار جديد من هذا الملف أو زر التحديث (version.json).
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('version.json'))return;
e.respondWith(caches.open(C).then(async c=>{const nav=r.mode==='navigate'&&/\/(index\.html)?$/.test(u.pathname);const hit=await c.match(nav?'./':r,{ignoreSearch:nav});return hit||fetch(r)}))});
// تنبيهات الجوال: تظهر حتى والتطبيق مقفل، والضغط عليها يفتح الإشعارات داخل التطبيق
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{d={title:'الشاليه',body:e.data?e.data.text():''}}
e.waitUntil(self.registration.showNotification(d.title||'الشاليه',{body:d.body||'',tag:d.tag,icon:'icons/icon-192.png',lang:'ar',dir:'rtl',data:{url:'./#notes'}})
.then(()=>self.registration.getNotifications()).then(l=>navigator.setAppBadge&&navigator.setAppBadge(Math.max(1,l.length))).catch(()=>{}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c){c.postMessage({t:'open-notes'});return c.focus()}}return self.clients.openWindow('./#notes')}))});