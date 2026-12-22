// Rulează după orice modificare: node build-sw.js
const fs=require("fs"),c=require("crypto"),F=["date.enc","index.html","manifest.webmanifest",...fs.readdirSync(".").filter(f=>/\.(js|css)$/.test(f)&&!/^(sw|build-sw)\.js$/.test(f)),...["icons","fonts"].flatMap(d=>fs.readdirSync(d).filter(f=>/\.(png|svg|woff2)$/.test(f)).map(f=>d+"/"+f))];
const h=c.createHash("sha1");F.forEach(f=>h.update(fs.readFileSync(f)));
fs.writeFileSync("sw.js",`// generat de build-sw.js
const P="testpath-",C=P+"${h.digest("hex").slice(0,10)}",F=${JSON.stringify(["./",...F])};
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
// aceeași adresă găzduiește și alte aplicații: ștergem numai memoria acestui ghid
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(P)&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||!e.request.url.startsWith(self.registration.scope))return;e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
`);
