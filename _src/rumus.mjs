// Pengurai rumus: {a|b} pecahan, √[a] akar, ^x dan _x pangkat dan indeks, ^(..) dan _(..) untuk yang lebih dari satu huruf.
import fs from 'node:fs';
const es = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const TEGAK = new Set('sin cos tan sec log ln lim det dan maka jika Ek Ep Em KM TI Mr Ar pH pOH PB Me Mo kWh mol sel OH mL kg Σ π mg'.split(' '));
const pasang = (s, i, a, b) => { let d = 0; for (let k = i; k < s.length; k++) { if (s[k] === a) d++; else if (s[k] === b && --d === 0) return k; } throw new Error('kurung tidak lengkap: ' + s); };
export function rumusHtml(s, polos = false) {
  let o = '', i = 0; const besar = new Set();
  while (i < s.length) {
    const c = s[i];
    if (c === '{') { const z = pasang(s, i, '{', '}'), isi = s.slice(i + 1, z); let d = 0, p = -1; for (let k = 0; k < isi.length; k++) { if ('{['.includes(isi[k])) d++; else if ('}]'.includes(isi[k])) d--; else if (isi[k] === '|' && !d) { p = k; break; } } if (p < 0) throw new Error('pecahan tanpa garis: ' + s); o += `<span class="rm-p"><span>${rumusHtml(isi.slice(0, p), polos)}</span><span>${rumusHtml(isi.slice(p + 1), polos)}</span></span>`; i = z + 1; continue; }
    if (c === '√' && s[i + 1] === '[') { const z = pasang(s, i + 1, '[', ']'); o += `<span class="rm-a"><svg viewBox="0 0 12 24" preserveAspectRatio="none" aria-hidden="true"><path d="M1 14l3-1.500 3.500 9.500L12 1" vector-effect="non-scaling-stroke"/></svg><span>${rumusHtml(s.slice(i + 2, z), polos)}</span></span>`; i = z + 1; continue; }
    if (c === '"') { const z = s.indexOf('"', i + 1); o += es(s.slice(i + 1, z)); i = z + 1; continue; }
    if (s.startsWith(' // ', i)) { o += '<br>'; i += 4; continue; }
    if (c === '(') { const z = pasang(s, i, '(', ')'); if (/[{√]/.test(s.slice(i, z)) && /\{/.test(s.slice(i, z))) { besar.add(i); besar.add(z); } }
    if (besar.has(i)) { o += `<span class="rm-t">${c}</span>`; i++; continue; }
    if ('ΔΣ'.includes(c)) { o += c; i++; continue; }
    if (c === '^' || c === '_') { const t = c === '^' ? 'sup' : 'sub'; if (s[i + 1] === '(') { const z = pasang(s, i + 1, '(', ')'); o += `<${t}>${rumusHtml(s.slice(i + 2, z), polos)}</${t}>`; i = z + 1; } else { const x = s.slice(i + 1).match(/^(\d+|.)/)[0]; o += `<${t}>${polos || !/[A-Za-zα-ωμ]/.test(x) ? es(x) : `<i>${es(x)}</i>`}</${t}>`; i += 1 + x.length; } continue; }
    const m = s.slice(i).match(/^[A-Za-zÀ-ÿα-ωΑ-Ωμ̄]+/);
    if (m) { const k = m[0]; o += !polos && k.replace(/̄/g, '').length <= 3 && !TEGAK.has(k) ? `<i>${es(k)}</i>` : es(k); i += k.length; continue; }
    o += c === 'ǀ' ? '|' : es(c); i++;
  }
  return o;
}
// tulisan satu baris untuk pencarian dan pembaca layar
export const rumusTeks = (s) => {
  let o = s.replace(/ǀ/g, '|'), k; while ((k = o.indexOf('√[')) >= 0) { const z = pasang(o, k + 1, '[', ']'); o = o.slice(0, k + 1) + '(' + o.slice(k + 2, z) + ')' + o.slice(z + 1); }
  for (let n = 0; n < 6 && /\{/.test(o); n++) o = o.replace(/\{([^{}|]*(?:\([^{}]*\))?[^{}|]*)\|([^{}]*)\}/g, (m, a, b) => `${/[ +−×]/.test(a.trim()) ? `(${a})` : a}/${/[ +−×]/.test(b.trim()) ? `(${b})` : b}`);
  return o.replace(/_\(([^()]*)\)/g, '$1').replace(/_([A-Za-z0-9∞])/g, '$1').replace(/\^([+−])(?=\])/g, '$1');
};
export const bacaRumus = (f) => { const T = []; fs.readFileSync(new URL('./bahasa/' + f, import.meta.url), 'utf8').split('\n').forEach((b) => { b = b.trim(); if (!b) return; if (b[0] === '#') { T.push({ n: b.slice(1).trim(), r: [] }); return; } const [n, r, ket, j, alat] = b.split(/\s*;;\s*/); if (!/^(SD|SMP|SMA)$/.test(j)) throw new Error('jenjang salah: ' + b); T[T.length - 1].r.push({ n, r, ket: ket || '', j, alat: alat || '' }); }); return T; };
