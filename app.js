{
const $=s=>document.querySelector(s),m=$("#m"),esc=s=>String(s??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt()+";");
const ultima=()=>S.drum.filter(d=>fisa(d.id)).at(-1)?.id||"acasa";const fisa=id=>FISE.find(f=>f.id===id),fin=id=>FINALE.find(f=>f.id===id),ro=n=>String(n).replace(".",",");
const BAZA="Baterie, încărcare, fire";const NV={bun:"✓ Bun",atentie:"! Atenție",defect:"✕ Problemă"};
const LISTA=[...TRASEE.map(t=>({...t,tip:"Traseu. "+t.d})),...FISE.map(f=>({...f,tip:f.scop})),...CODURI.map(([c,t,n="traseu"])=>({id:n,titlu:c+": "+t,tr:TRASEE.find(x=>x.id===n)?.tr,tip:n==="traseu"?"Deschide traseul „"+TRASEE[0].titlu+"”":"Deschide fișa „"+fisa(n).titlu+"”"}))];
let S={drum:[],masina:"",nota:"",parere:"",are:["multimetru","osciloscop","powerprobe","tester"],lucrari:[],lipsa:[]};
const gol=()=>({tr:"",drum:[],masina:"",nota:"",parere:""});
try{Object.assign(S,JSON.parse(localStorage.getItem("ghid1")||"{}"))}catch{}
if(!S.v2){S.are=[...new Set([...S.are,"fum","manometru","atelier","bec"])];S.v2=1}const tine=()=>{try{localStorage.setItem("ghid1",JSON.stringify(S))}catch{}};
const ist=pana=>Object.fromEntries((pana?S.drum.slice(0,S.drum.findIndex(d=>d.id===pana)<0?undefined:S.drum.findIndex(d=>d.id===pana)):S.drum).map(d=>[d.id,d]));
const mergi=h=>{if(location.hash==="#"+h)arata();else location.hash=h};

function desen(l){ // schemă de conectare: baterie, alternator, aparat
  if(!l)return"";if(typeof l==="string")return DES[l]();if(l.k)return SCHEME[l.k](l);
  const P={bp:[92,70],bm:[92,150],ap:[478,70],ac:[478,150],ct:[478,110]},R="var(--red)",K="var(--ink)",cmd=l[0][0]==="ct";
  const fir=(c,d)=>`<path fill="none" stroke="${c}" stroke-width="4" d="${d}"/>`,pct=(p,c)=>`<circle cx="${P[p][0]}" cy="${P[p][1]}" r="8" fill="${c}"/>`;
  const cutie=(x,t)=>`<rect x="${x-72}" y="246" width="144" height="46" rx="6" fill="#F39200" stroke="#141414" stroke-width="2"/><text x="${x}" y="276" text-anchor="middle" style="fill:#141414">${t}</text>`;
  let f;
  if(l.length>1)f=fir(R,"M92 70H138V232H170V246")+fir(K,"M478 70H440V206H230V246")+fir(R,"M92 150H112V219H380V246")+fir(K,"M478 150H460V232H440V246")+pct("bp",R)+pct("ap",K)+pct("bm",R)+pct("ac",K)+cutie(200,"V pe plus")+cutie(410,"V pe masă");
  else if(cmd)f=fir(R,"M478 110H450V224H330V246")+fir(K,"M92 150H116V224H266V246")+pct("ct",R)+pct("bm",K)+cutie(298,"Osciloscop");
  else f=fir(R,"M92 70H140V216H330V246")+fir(K,"M92 150H116V232H266V246")+pct("bp",R)+pct("bm",K)+cutie(298,l[0][2]);
  return `<div class="fig"><svg viewBox="0 0 600 300" role="img" aria-label="Unde se conectează aparatul"><path d="M50 40V32H538V40M50 180V190H538V180" fill="none" stroke="${K}" stroke-width="5" opacity=".3"/><text x="294" y="22" text-anchor="middle">cablul B+</text><text x="294" y="180" text-anchor="middle">masa motorului</text>
  <rect x="6" y="40" width="86" height="140" rx="6" fill="var(--bg)" stroke="${K}" stroke-width="2"/><text x="46" y="117" text-anchor="middle">Baterie</text><text x="76" y="77" text-anchor="middle">+</text><text x="76" y="157" text-anchor="middle">−</text>
  <rect x="478" y="40" width="118" height="140" rx="30" fill="var(--bg)" stroke="${K}" stroke-width="2"/><text x="537" y="68" text-anchor="middle">B+</text><text x="537" y="${cmd?96:117}" text-anchor="middle">Alternator</text>${cmd?'<text x="537" y="124" text-anchor="middle">comandă</text>':""}<text x="537" y="158" text-anchor="middle">carcasă</text>${f}</svg></div>`}
const fg=(h,a,x)=>`<div class="fig"><svg viewBox="0 0 600 ${h}" role="img" aria-label="${a}">${x}</svg></div>`;
const tx=(x,y,t,a="middle",c="var(--ink)")=>`<text x="${x}" y="${y}" text-anchor="${a}" style="fill:${c==="var(--red)"?"var(--redt)":c}">${t}</text>`;
const ln=(d,c="var(--ink)",w=4)=>`<path fill="none" stroke="${c}" stroke-width="${w}" d="${d}"/>`;
const bat=(y=50)=>`<rect x="6" y="${y}" width="96" height="120" rx="6" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/>${tx(50,y+67,"Baterie")}${tx(86,y+27,"+")}${tx(86,y+107,"−")}`;
const gal=(x,y,w,t)=>`<rect x="${x}" y="${y}" width="${w}" height="46" rx="6" fill="#F39200" stroke="#141414" stroke-width="2"/>${tx(x+w/2,y+30,t,"middle","#141414")}`;
const DES={
 cleste:()=>fg(250,"Cleștele pe cablul de minus al bateriei",bat()+ln("M102 70H440")+ln("M102 150H440")+`<rect x="440" y="50" width="150" height="120" rx="6" fill="var(--bg)" stroke="var(--ink)" stroke-width="2"/>`+tx(515,104,"Mașina")+tx(515,130,"adormită")+`<ellipse cx="260" cy="150" rx="20" ry="36" fill="none" stroke="var(--red)" stroke-width="8"/>`+ln("M260 186V198","var(--red)")+gal(190,198,140,"Clește, mA")+tx(310,137,"toate firele","start")),
 siguranta:()=>fg(250,"Sondele pe cele două puncte de test ale siguranței",tx(300,24,"Siguranța rămâne la locul ei")+ln("M40 110H190M410 110H560")+tx(100,96,"alimentare")+tx(500,96,"consumator")+`<path d="M190 60H410V120H380V150H340V120H260V150H220V120H190Z" fill="light-dark(#ffe0b3,#5a3600)" stroke="var(--ink)" stroke-width="2"/><rect x="222" y="66" width="22" height="12" fill="var(--ink)"/><rect x="356" y="66" width="22" height="12" fill="var(--ink)"/>`+tx(300,102,"10")+ln("M233 72V46H160V212H228","var(--red)")+ln("M367 72V46H440V212H372")+gal(228,190,144,"mV")),
 fir:()=>fg(270,"Firul testat între baterie și bec, cu voltmetrul pe bec",bat()+ln("M102 70H190")+tx(300,40,"firul testat, liber la ambele capete")+ln("M190 70H410","var(--red)",8)+ln("M410 70H470V84")+`<circle cx="470" cy="112" r="28" fill="#F39200" stroke="var(--ink)" stroke-width="2"/>`+ln("M452 94L488 130M488 94L452 130","#141414",2.5)+tx(520,104,"bec","start")+tx(520,126,"21 W","start")+ln("M470 140V150H102")+ln("M440 70V180H330V206","var(--red)",3)+ln("M470 150V206H440",undefined,3)+gal(280,206,160,"V la bec"))};
// semnale generate din biți proprii, nu copiate după o captură
const biti=(b,x,w,sus,jos)=>[...b].map((c,i)=>`H${(x+i*w).toFixed(1)}V${c==="1"?sus:jos}`).join("")+`H${(x+b.length*w).toFixed(1)}`;
const FIG={...GRAFICE,unda,
 semnal(){const p=[["00000001010101011001011010011","0"],["000000010101010110100110010110"],["00000001010101010011010110101"]];let l="M20 50";p.forEach((q,i)=>l+=biti(q[0],[50,230,440][i],3.6,50,106)+"V50");l+="H580";
  const r="0110100101101001011101001011010010110100101101001010110100101101001011010",b="M20 172"+biti(r,20,560/r.length,172,228);let w="M20 294";for(let i=0;i<14;i++)w+=`H${20+i*40}V294H${20+i*40+26}V350`;w+="H580";
  return fg(480,"Semnal LIN, BSS, PWM și LIN stricat",tx(20,34,"LIN: pachete cu pauze","start")+ln(l,undefined,2.5)+tx(20,156,"BSS: biți inegali, fără pauze","start")+ln(b,undefined,2.5)+tx(20,278,"PWM: impulsuri egale","start")+ln(w,undefined,2.5)+tx(20,400,"LIN ținut la masă: aproape mereu jos","start","var(--red)")+ln("M20 470H80V414H88V470H210V414H218V470H340V414H348V470H470V414H478V470H580","var(--red)",2.5)).replace("</svg>",`</svg><p class="mut">Desene schematice. Nivelul de sus e tensiunea bateriei, cel de jos aproape de masă.</p>`)},
 inteligent(){const y=v=>210-(v-12)*46;return fg(270,"Exemplu de tensiune la încărcarea inteligentă",[12.5,13.5,14.5,15.5].map(v=>ln(`M60 ${y(v)}H590`,"var(--line)",1.5)+tx(52,y(v)+7,ro(v),"end")).join("")+ln(`M60 ${y(12.5)}H90V${y(14.5)}H190V${y(12.9)}H330V${y(14.2)}H460V${y(15.4)}H520V${y(12.9)}H590`,"var(--red)",4)+tx(140,y(14.5)-12,"pornire")+tx(260,y(12.9)-12,"economie")+tx(395,y(14.2)-12,"faruri")+tx(490,y(15.4)-12,"frână de motor")+tx(325,250,"timp")).replace("</svg>",`</svg><p class="mut">Exemplu desenat, în volți. Aceeași mașină, fără niciun defect, trece prin toate valorile acestea.</p>`)},
 somn(){return fg(240,"Curentul scade în trepte până adoarme mașina",ln("M50 20V200H590","var(--mut)",2)+ln("M50 40H120V78H200V120H290V160H350V188H590")+tx(130,58,"blocare","start")+tx(212,112,"modulele se opresc pe rând","start")+tx(445,178,"aici citești")+ln("M430 188H500V120H512V188","var(--red)",3).replace("H500","H560").replace("H512","H572")+tx(566,110,"trezire","middle","var(--red)")+tx(320,228,"timp, până la o oră sau mai mult")).replace("</svg>",`</svg><p class="mut">Desen schematic. O singură trezire scurtă poate fi normală; treziri dese, nu.</p>`)}};
function unda(){ // redresare trifazată: cea mai pozitivă fază minus cea mai negativă
  const f=(x0,lip)=>{let d="";for(let i=0;i<=250;i++){const a=i/250*Math.PI*4,s=[0,1,2].map(k=>Math.sin(a+k*2*Math.PI/3));const v=Math.max(...(lip?s.slice(1):s))-Math.min(...s);d+=(i?"L":"M")+(x0+i)+" "+(164-v*66).toFixed(1)}return d};
  return `<div class="fig"><svg viewBox="0 0 600 180" role="img" aria-label="Cocoașe egale cu diode bune, goluri regulate cu o diodă întreruptă"><text x="20" y="24">Diode bune</text><text x="330" y="24">Diodă întreruptă</text><path d="M20 172H270M330 172H580" stroke="var(--line)" stroke-width="2"/><path d="${f(20)}" fill="none" stroke="var(--ink)" stroke-width="3"/><path d="${f(330,1)}" fill="none" stroke="var(--red)" stroke-width="3"/></svg><p class="mut">Desen schematic, nu captură. Îl înlocuim cu forme măsurate de tine.</p></div>`}

const drum=()=>S.drum.length?`<ol class="drum" aria-label="Pașii făcuți">${S.drum.map(d=>`<li style="margin:0"><button data-go="${d.id}">${esc(d.titlu)}<b>${esc(d.rez)}</b></button></li>`).join("")}</ol>`:"";
const rand=x=>`<button data-go="${x.id}"${x.tr?` data-tr="${esc(x.tr)}"`:""}><span><b>${esc(x.titlu)}</b><small>${esc(x.tip)}</small></span></button>`;

function toate(){
  m.innerHTML=(S.drum.length?`<section><h3>Lucrare începută</h3><p class="mut">${esc(S.masina||"Mașină fără nume")}, ${S.drum.length===1?"un pas făcut":S.drum.length+" pași făcuți"}</p><div class="act"><button class="b1" data-go="${S.drum.at(-1).n}">Continuă</button><button class="b2" data-a="nou">Începe alta</button></div></section>`:"")+
  `<section><p class="mut" style="margin-bottom:14px">Prototip, neverificat în atelier.</p><h2>Trasee de diagnostic</h2><div class="rows">${TRASEE.map(t=>rand({...t,tip:t.d})).join("")}</div></section>
  <section><h2>Toate fișele, pe domenii</h2><p class="mut" style="margin-top:6px">${FISE.length} de fișe. Sau scrie în căutare.</p><div style="margin-top:12px">${[...new Set(FISE.map(f=>f.dom||BAZA))].map(d=>{const l=FISE.filter(f=>(f.dom||BAZA)===d);return `<details class="dom"><summary>${d} <span class="mut">${l.length}</span></summary><div class="rows">${l.map(f=>rand({...f,tip:f.scop})).join("")}</div></details>`}).join("")}</div></section>
  <section><fieldset><legend><h3>Aparatele mele</h3></legend><p class="mut">Fișele îți spun când lipsește ceva.</p><div class="ap">${Object.entries(APARATE).map(([k,t])=>`<label><input type="checkbox" id="ap-${k}" data-ap="${k}" ${S.are.includes(k)?"checked":""}>${t}</label>`).join("")}</div></fieldset></section>
  <section><h3>Pentru dezvoltarea ghidului</h3><p class="mut" style="margin-top:6px">${S.lucrari.length} din 3 mașini de probă încheiate. ${S.lipsa.length?"Căutări fără răspuns: "+S.lipsa.map(esc).join(", ")+".":"Nicio căutare fără răspuns."} Datele rămân doar în acest browser.</p>${S.lucrari.length||S.lipsa.length?'<div class="act"><button class="b2" data-a="tot">Copiază tot</button></div>':""}</section>`}
function rezultate(q){const r=cauta(q,LISTA).slice(0,12);
  m.innerHTML=r.length?`<section><h2>Rezultate</h2><div class="rows">${r.map(rand).join("")}</div></section>`:`<section><h2>Încă nu avem fișă pentru „${esc(q)}”</h2><p style="margin-top:8px">Încearcă numele piesei sau codul. Dacă o notezi, știm ce să scriem mai departe.</p><div class="act"><button class="b1" data-a="lipsa">Notează căutarea</button></div></section>`}
function start(){m.innerHTML=drum()+`<h2>${START.titlu}</h2><div style="margin-top:14px"><label for="mas" style="font-weight:600">Mașina</label><input class="txt" id="mas" data-t="masina" value="${esc(S.masina)}" placeholder="Marcă, motor, an"></div><p class="sig"><b>Siguranță.</b> ${START.siguranta}</p><ol>${START.pasi.map(p=>`<li>${p}</li>`).join("")}</ol><div class="act">${START.optiuni.map(([t,n],i)=>`<button class="${i?"b2":"b1"}" data-op="${i}">${t}</button>`).join("")}</div>`}
function carte(f){
  const v=S.drum.find(d=>d.id===f.id)?.brut||{},lip=f.aparate.filter(a=>!S.are.includes(a));
  m.innerHTML=drum()+`<h2>${f.titlu}</h2><p style="margin-top:8px">${f.scop}</p><p class="mut" style="margin-top:6px">${f.aparate.map(a=>APARATE[a]).join(", ")}${f.optional?". Opțional: "+f.optional.map(a=>APARATE[a].toLowerCase()).join(", "):""}${lip.length?`. <b>Îți lipsește: ${lip.map(a=>APARATE[a].toLowerCase()).join(", ")}.</b>`:""}</p>
  <p class="sig"><b>Siguranță.</b> ${f.siguranta}</p>${desen(f.desen)}
  <div class="duo"><div><h3>Pregătire</h3><ul>${f.conditii.map(p=>`<li>${p}</li>`).join("")}</ul><p style="margin-top:12px"><b>Setare:</b> ${f.setari}</p></div><div><h3>Măsurare</h3><ol>${f.pasi.map(p=>`<li>${p}</li>`).join("")}</ol></div></div>${f.fig?FIG[f.fig]():""}
  <form id="fo" novalidate><h3>Ce ai măsurat?</h3><div class="cp">${f.campuri.map(c=>`<label for="c-${c.id}">${c.et}<div>${c.opt?`<select id="c-${c.id}">${c.opt.map(([k,t])=>`<option value="${k}" ${v[c.id]===k?"selected":""}>${t}</option>`).join("")}</select>`:`<input id="c-${c.id}" inputmode="${c.min<0?"text":"decimal"}" autocomplete="off" placeholder="${c.ex}" value="${esc(v[c.id])}"><i>${c.um}</i>`}</div></label>`).join("")}</div><button class="b1">Vezi rezultatul</button><p class="er" id="er" role="alert"></p></form><div id="vd" aria-live="polite"></div>
  <details><summary>Limite, surse și încredere</summary><p style="margin-top:8px">${f.limite}</p><p style="margin-top:8px">${f.nota}</p><ul>${f.surse.map(s=>`<li>${SURSE[s][1]?`<a href="${SURSE[s][1]}">${SURSE[s][0]}</a>`:SURSE[s][0]}</li>`).join("")}</ul><p><b>Ciornă.</b> Fișa nu a fost încă verificată pe mașină. Dacă datele producătorului diferă, folosește-le pe ale lui.</p></details>`;
  $("#fo").onsubmit=e=>{e.preventDefault();calc(f)};
  $("#fo").oninput=()=>{$("#vd").innerHTML="";$("#er").textContent=""};
}
function calc(f){
  const val={},brut={},rez=[];
  for(const c of f.campuri){const el=$("#c-"+c.id);brut[c.id]=el.value;
    if(c.opt){val[c.id]=el.value;const t=el.selectedOptions[0].text;if(!/^(nu-stiu|na|fara)$/.test(el.value)&&!t.startsWith("Nu am "))rez.push(t.length<4?c.et+": "+t.toLowerCase():t)}
    else{const n=numar(el.value);if(isNaN(n)||n<c.min||n>c.max){$("#er").textContent=`${c.et}: scrie un număr între ${ro(c.min)} și ${ro(c.max)} ${c.um}${c.min<0?"":", fără semn"}.${n>c.max&&c.um==="V"?" Verifică dacă nu ai citit în mV.":""}`;el.focus();return}val[c.id]=n;rez.push(ro(n)+" "+c.um)}}
  $("#er").textContent="";
  const r=evalueaza(f,val,ist(f.id)),i=S.drum.findIndex(d=>d.id===f.id);
  // o măsurătoare refăcută anulează concluziile de după ea
  if(i>=0)S.drum=S.drum.slice(0,i);
  S.drum.push({id:f.id,titlu:f.titlu,val,brut,verdict:r.v,t:r.t,n:r.n,rez:rez.join(" / ")||"fără date"});tine();
  const nx=fisa(r.n)||fin(r.n),l=$(".drum");
  if(l)l.outerHTML=drum();else m.insertAdjacentHTML("afterbegin",drum());
  $("#vd").className=r.v;$("#vd").innerHTML=`<p class="st">${NV[r.v]}</p><h2>${r.t}</h2><p>${r.d}</p><div class="act"><button class="b1" data-go="${r.n}">${r.n===f.id?"Măsoară din nou":fisa(r.n)?"Urmează: "+nx.titlu:"Vezi concluzia"}</button></div>`;
  $("#vd").scrollIntoView({block:"nearest"});
}
function raport(d=S){return [`Diagnoză: ${d.tr||"măsurători separate"}`,`Mașina: ${d.masina||"nenotată"}`,...d.drum.map(x=>`- ${x.titlu}: ${x.rez}. ${x.t}`),d.concluzie?`Concluzie: ${d.concluzie}`:"",d.parere?`Ghidul: ${d.parere}`:"",d.nota?`Observații: ${d.nota}`:""].filter(Boolean).join("\n")}
function final(f){m.innerHTML=drum()+`<h2>${f.titlu}</h2><p style="margin-top:8px">${f.d}</p><ol style="margin-top:16px">${f.lista.map(p=>`<li>${p}</li>`).join("")}</ol><p style="margin-top:14px"><b>Înainte să predai mașina:</b> cauza găsită explică reclamația clientului? Reprodu condițiile în care apărea.</p><div class="act"><button class="b1" data-go="${f.refa==="*"?ultima():f.refa}">${f.refaT||"Refă testul după reparație"}</button>${f.alt?`<button class="b2" data-go="${f.alt[0]}">${f.alt[1]}</button>`:""}<button class="b2" data-a="raport">Copiază raportul</button></div>
  <section style="margin-top:34px"><h3>Încheie lucrarea</h3><label for="mas" style="display:block;margin-top:12px">Mașina<input class="txt" id="mas" data-t="masina" value="${esc(S.masina)}" placeholder="Marcă, motor, an"></label><label for="par" style="display:block;margin-top:12px">Cum a fost ghidul?<select class="txt" id="par" data-t="parere">${["","M-a ajutat","M-a încurcat","O valoare nu se potrivește"].map(o=>`<option ${o===S.parere?"selected":""} value="${o}">${o||"Alege"}</option>`).join("")}</select></label><label for="not" style="display:block;margin-top:12px">Observații<textarea id="not" rows="3" data-t="nota" placeholder="Ce ai găsit de fapt, ce lipsește">${esc(S.nota)}</textarea></label><div class="act"><button class="b1" data-a="gata" data-c="${esc(f.titlu)}">Salvează și închide</button></div></section>`}

function arata(){const h=location.hash.slice(1)||"acasa",f=fisa(h)||fin(h)||h==="traseu"||h==="toate";document.body.dataset.v=f?"pagina":"acasa";$("#q").value="";
  if(h==="traseu")start();else if(h==="toate")toate();else if(fisa(h))carte(fisa(h));else if(fin(h))final(fin(h));else m.innerHTML="";scrollTo(0,0)}
async function copie(t,b){const v=b.textContent;try{await navigator.clipboard.writeText(t);b.textContent="Copiat"}catch{let z=$("#cop");if(!z){b.parentNode.insertAdjacentHTML("afterend",'<textarea id="cop" rows="8" readonly aria-label="Text de copiat"></textarea>');z=$("#cop")}z.value=t;z.select();return}setTimeout(()=>b.textContent=v,1600)}
$("#q").oninput=e=>{const q=e.target.value.trim();if(q){document.body.dataset.v="pagina";rezultate(q)}else arata()};
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.q){$("#q").value=d.q;rezultate(d.q)}
  else if(d.go){if(d.tr){if(S.tr!==d.tr&&S.drum.length)S.drum=[];S.tr=d.tr;tine()}mergi(d.go)}
  else if(d.op!==undefined){const[t,n]=START.optiuni[d.op];S.drum=[{id:"traseu",titlu:"Control vizual",rez:t,t:"",n,val:{},verdict:+d.op?"defect":"bun"}];tine();mergi(n)}
  else if(d.a==="nou"){Object.assign(S,gol());tine();mergi("traseu")}
  else if(d.a==="lipsa"){const q=$("#q").value.trim();if(!S.lipsa.includes(q))S.lipsa.push(q);tine();b.textContent="Notat";b.disabled=true}
  else if(d.a==="raport")copie(raport(),b);
  else if(d.a==="tot")copie(S.lucrari.map(raport).join("\n\n")+(S.lipsa.length?"\n\nCăutări fără răspuns: "+S.lipsa.join(", "):""),b);
  else if(d.a==="gata"){S.lucrari.push({tr:S.tr,drum:S.drum,masina:S.masina,nota:S.nota,parere:S.parere,concluzie:d.c});Object.assign(S,gol());tine();mergi("toate")}});
const camp=e=>{const d=e.target.dataset;if(d.t){S[d.t]=e.target.value;tine()}if(d.ap){S.are=e.target.checked?[...new Set([...S.are,d.ap])]:S.are.filter(x=>x!==d.ap);tine()}};
document.addEventListener("input",camp);document.addEventListener("change",camp);
addEventListener("hashchange",arata);
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S,c:[...document.querySelectorAll("#fo input,#fo select")].map(e=>[e.id,e.value])}));
const porneste=d=>{if(d?.S)S=d.S;arata();(d?.c||[]).forEach(([i,v])=>{const e=document.getElementById(i);if(e)e.value=v})};
hot?.ready?hot.ready(porneste):porneste({});
}