// Fișele sunt criptate în date.enc (AES-256-GCM). Cheia se obține din cod și rămâne pe dispozitiv.
{const SARE="5igLb6SrZsgela/aEYPjMQ==",RUNDE=600000,m=document.querySelector("#m");
const db=(mod,f)=>new Promise((ok,no)=>{const r=indexedDB.open("testpath",1);r.onupgradeneeded=()=>r.result.createObjectStore("k");r.onerror=()=>no(r.error);r.onsuccess=()=>{const q=f(r.result.transaction("k",mod).objectStore("k"));q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)}});
const cheie=async cod=>crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",iterations:RUNDE,salt:Uint8Array.from(atob(SARE),c=>c.charCodeAt())},await crypto.subtle.importKey("raw",new TextEncoder().encode(cod),"PBKDF2",false,["deriveKey"]),{name:"AES-GCM",length:256},false,["decrypt"]);
let date;const ia=async()=>{if(!date){const r=await fetch("date.enc");if(!r.ok)throw Error("retea");date=await r.arrayBuffer()}return date};
const deschide=async k=>{const b=await ia();return new TextDecoder().decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:b.slice(0,12)},k,b.slice(12)))};
const pune=t=>{const s=document.createElement("script");s.textContent=t;document.body.append(s)};
const incarca=f=>new Promise((ok,no)=>{const s=document.createElement("script");s.src=f;s.onload=ok;s.onerror=no;document.body.append(s)});
const porneste=async t=>{pune(t);await incarca("engine.js");document.body.classList.remove("inchis");await incarca("app.js")};
const cere=()=>{m.innerHTML='<form id="lac"><label for="cod"><h3>Cod de acces</h3></label><input id="cod" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXX-XXXX"><button class="b1">Deschide</button><p class="er" id="lm" role="alert"></p></form>';
 const f=document.querySelector("#lac"),e=document.querySelector("#lm"),b=f.querySelector("button");
 f.onsubmit=async ev=>{ev.preventDefault();e.textContent="Se verifică…";b.disabled=true;let t,k;
  try{await ia();k=await cheie(document.querySelector("#cod").value.toUpperCase().replace(/[^A-Z0-9]/g,""));t=await deschide(k)}
  catch(x){e.textContent=x.name==="OperationError"?"Cod greșit. Verifică literele și cifrele.":"Nu am putut încărca fișele. Verifică internetul.";b.disabled=false;return}
  try{await db("readwrite",o=>o.put(k,"cheie"))}catch{}
  await porneste(t)}};
(async()=>{let k,t;try{k=await db("readonly",o=>o.get("cheie"))}catch{}if(!k)return cere();try{t=await deschide(k)}catch(x){if(x.name==="OperationError")return cere();m.textContent="Nu am putut încărca fișele. Verifică internetul și deschide din nou.";return}await porneste(t)})()}
