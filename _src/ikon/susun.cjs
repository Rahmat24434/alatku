// Menyusun data ikon untuk alat "Ikon Gratis". Sumber: Lucide (ISC) dan Tabler Icons (MIT), tanpa ikon merek.
// Jalankan: node _src/ikon/susun.cjs <folder lucide-static> <folder @tabler/icons>
const fs = require('fs'), path = require('path'), [, , L, T] = process.argv, KELUAR = path.join(__dirname, '../../assets/');
const f = (v) => String(Math.round(v * 1000) / 1000);
function jalur(t, a) {
  const x = +a.x || 0, y = +a.y || 0;
  if (t === 'path') return a.d.trim().replace(/^m/, 'M');
  if (t === 'circle') { const r = +a.r, cx = +a.cx, cy = +a.cy; return `M${f(cx - r)} ${f(cy)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0z`; }
  if (t === 'ellipse') { const rx = +a.rx, ry = +a.ry, cx = +a.cx, cy = +a.cy; return `M${f(cx - rx)} ${f(cy)}a${f(rx)} ${f(ry)} 0 1 0 ${f(2 * rx)} 0a${f(rx)} ${f(ry)} 0 1 0 ${f(-2 * rx)} 0z`; }
  if (t === 'line') return `M${a.x1} ${a.y1}L${a.x2} ${a.y2}`;
  if (t === 'polyline' || t === 'polygon') { const p = a.points.trim().split(/[\s,]+/); let s = 'M' + p[0] + ' ' + p[1]; for (let i = 2; i < p.length; i += 2) s += 'L' + p[i] + ' ' + p[i + 1]; return s + (t === 'polygon' ? 'z' : ''); }
  if (t === 'rect') { const w = +a.width, h = +a.height, r = Math.min(+(a.rx || a.ry || 0), w / 2, h / 2); if (!r) return `M${f(x)} ${f(y)}h${f(w)}v${f(h)}h${f(-w)}z`; const c = (u, v) => `a${f(r)} ${f(r)} 0 0 1 ${f(u)} ${f(v)}`; return `M${f(x + r)} ${f(y)}h${f(w - 2 * r)}${c(r, r)}v${f(h - 2 * r)}${c(-r, r)}h${f(2 * r - w)}${c(-r, -r)}v${f(2 * r - h)}${c(r, -r)}z`; }
  throw new Error('unsur ' + t);
}
// garis|isi : bagian yang diisi penuh dipisah dengan |
function gabung(n) { let g = '', s = ''; n.forEach(([t, a]) => { if (a.fill && a.fill !== 'none' && !(t === 'circle' && +a.r <= 1)) s += jalur(t, a); else g += jalur(t, a); }); return s ? g + '|' + s : g; }
const buang = new Set('icon icons with and the of for a an to in on'.split(' '));
function kata(nama, l) { const ada = new Set(nama.split('-')), o = []; l.forEach((w) => String(w).toLowerCase().split(/[^a-z0-9]+/).forEach((z) => { if (z.length > 1 && !buang.has(z) && !ada.has(z)) { ada.add(z); o.push(z); } })); return o.slice(0, 14).join(' '); }
const ln = JSON.parse(fs.readFileSync(path.join(L, 'icon-nodes.json'))), lt = JSON.parse(fs.readFileSync(path.join(L, 'tags.json'))), to = JSON.parse(fs.readFileSync(path.join(T, 'tabler-nodes-outline.json'))), tf = JSON.parse(fs.readFileSync(path.join(T, 'tabler-nodes-filled.json'))), ti = JSON.parse(fs.readFileSync(path.join(T, 'icons.json')));
// ikon merek dan gambar yang tidak pantas dilewati
const LARANG = /^brand-|middle-finger|swastika|poo\b|cannabis/;
const lk = Object.keys(ln).filter((k) => !LARANG.test(k)), tk = Object.keys(to).filter((k) => !LARANG.test(k) && ti[k] && ti[k].category && ti[k].category !== 'Brand'), tk2 = Object.keys(tf).filter((k) => tk.includes(k));
const berkas = (nama, asal, kunci, l) => { fs.writeFileSync(KELUAR + nama, `/* Alatku: ikon ${asal}. Dibuat oleh _src/ikon/susun.cjs */\n(function(w){w.Alatku=w.Alatku||{};w.Alatku.${kunci}=${JSON.stringify(l.join('\n'))};})(typeof window!=='undefined'?window:globalThis);\n`); console.log(nama, l.length, fs.statSync(KELUAR + nama).size); };
berkas('ikon-lucide.js', 'Lucide, lisensi ISC', 'IKL', lk.map((k) => k + '\t' + gabung(ln[k]) + '\t' + kata(k, lt[k] || [])));
berkas('ikon-tabler.js', 'Tabler Icons, lisensi MIT, tanpa ikon merek', 'IKT', tk.map((k) => k + '\t' + gabung(to[k]) + '\t' + kata(k, (ti[k].tags || []).concat(ti[k].category))));
berkas('ikon-isi.js', 'Tabler Icons bentuk penuh, lisensi MIT', 'IKF', tk2.map((k) => k + '\t' + gabung(tf[k])));
// kamus Indonesia ke kata kunci bahasa Inggris
const km = fs.readFileSync(path.join(__dirname, 'kamus.txt'), 'utf8').trim().split('\n').map((x) => x.trim()).filter(Boolean).join(';');
fs.writeFileSync(KELUAR + 'ikon-kamus.js', `/* Alatku: kamus pencarian ikon, Indonesia ke Inggris. Sumber: _src/ikon/kamus.txt */\n(function(w){w.Alatku=w.Alatku||{};w.Alatku.IKK=${JSON.stringify(km)};})(typeof window!=='undefined'?window:globalThis);\n`);
