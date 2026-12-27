const C='yfp-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(async c=>{
  await c.addAll(['/','/manifest.json','/icon.svg','/models/pose.task','/wasm/vision_wasm_internal.js','/wasm/vision_wasm_internal.wasm']);
  const html=await (await c.match('/')).text();
  await c.addAll([...new Set(html.match(/\/_next\/static\/[^"']+\.(js|css)/g))])}))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.startsWith('/api'))return;
  const net=()=>fetch(e.request).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(e.request,x))}return r});
  e.respondWith(e.request.mode==='navigate'?net().catch(()=>caches.match('/')):caches.match(e.request).then(h=>h||net()))});
