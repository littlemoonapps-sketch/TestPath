// Căutare și reguli, fără nicio valoare tehnică.
const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9+]+/g, " ").trim();
function aproape(a, b) { // cel mult o literă diferență
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i);
}
const GOALE = new Set("la de pe cu si in din un o e ce cum sa se imi mi care fac vreau masor masurat test testez verific masina auto".split(" "));
function cauta(q, lista) {
  const ts = norm(q).split(" ").filter(t => t && !GOALE.has(t));
  if (!ts.length) return [];
  return lista.map(x => {
    const tit = norm(x.titlu).split(" "), alt = norm(x.cauta || "").split(" "); let s = 0, gasit = 0;
    for (const t of ts) {
      const p = tit.includes(t) ? 6 : t.length > 2 && tit.some(w => w.startsWith(t)) ? 5 : alt.includes(t) ? 4 : t.length > 2 && alt.some(w => w.startsWith(t)) ? 3
        : t.length > 4 && !/\d/.test(t) && [...tit, ...alt].some(w => w.length > 4 && aproape(t, w)) ? 2 : 0;
      if (p) gasit++; s += p;
    }
    return { x, s: gasit * 2 >= ts.length && !(ts.length > 1 && gasit === 1 && ts.includes("nu")) ? s * gasit / ts.length : 0 };
  }).filter(r => r.s > 0).sort((a, b) => b.s - a.s).map(r => r.x);
}
const numar = s => { const t = String(s ?? "").trim().replace(",", "."); return /^[-−]?\d+(\.\d+)?$/.test(t) ? Number(t.replace("−", "-")) : NaN; };
// istoric: { idFisa: { val, verdict } }
function evalueaza(fisa, val, istoric = {}) {
  const v = { ...val };
  const r0 = Math.round, r1 = x => Math.round(x * 10) / 10, r3 = x => Math.round(x * 1000) / 1000;
  const OP = { "+": (a, b) => r3(a + b), "-": (a, b) => r3(a - b), "/": (a, b) => r0(a / b), "%": (a, b) => r0(a / b * 100), "/1": (a, b) => r1(a / b), "/2": a => r0(a / 2), "/100": (a, b) => r0(a / b * 100), "100-": a => 100 - a };
  for (const [k, [a, op, b]] of Object.entries(fisa.calc || {})) v[k] = op === "peste" ? v[a] > b : op === "tabel" ? r0(v[a] / fisa.tabel[v[b]] * 1000) : OP[op](+v[a], +v[b]);
  const ok = ([k, op, x]) => {
    if (op === "verdict") return istoric[k]?.verdict === x;
    if (op === "facut") return !!istoric[k] === x;
    let y = v[k]; if (k.includes(".")) { const [f, c] = k.split("."); y = istoric[f]?.val?.[c]; }
    if (y === undefined) return false;
    if (typeof x === "string" && "<>".includes(op[0])) x = v[x];
    if (op === "<=") return y <= x;
    if (op === ">=") return y >= x;
    return op === ">" ? y > x : op === "<" ? y < x : op === "in" ? x.includes(y) : String(y) === String(x);
  };
  const r = fisa.reguli.find(r => r.c.every(ok)), pune = t => t.replace(/\{(\w+)\}/g, (_, k) => String(v[k]).replace(".", ","));
  return { ...r, t: pune(r.t), d: pune(r.d) };
}
if (typeof module !== "undefined") module.exports = { norm, cauta, numar, evalueaza };
