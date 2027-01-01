// 每次改版都要改 C 的号码，手机才会发现新版并自动换上
const C='meow-v45',F=['./','style.css','app.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','meow1.mp3','meow2.mp3','meow3.mp3','meow4.mp3','oink1.mp3','oink2.mp3',...['coin','money','pop','back','yum','win','party','oh','ok'].map(n=>`s-${n}.mp3`)];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('meow-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const key=r.mode==='navigate'?'./':r;
 const net=fetch(r,r.mode==='navigate'?{}:{cache:'no-cache'}).then(async x=>{if(x.ok&&!x.redirected)await(await caches.open(C)).put(key,x.clone());return x});
 e.waitUntil(net.catch(()=>{}));e.respondWith(caches.match(key).then(h=>h||net))});
