/* Alatku: pekerja pemisah latar dan pencari wajah. Semua hitungan di perangkat pengguna.
   Orang: MODNet (Apache-2.0). Benda, hewan, logo: U2-Netp (Apache-2.0). Wajah: UltraFace (MIT). ONNX Runtime Web (MIT). */
import * as ort from '../../pasfotoku/assets/vendor/ort-1.31.1/ort.wasm.bundle.min.js';
const PF = new URL('../../pasfotoku/assets/', import.meta.url).href;
const BERKAS = {
  wasm: [PF + 'vendor/ort-1.31.1/ort-wasm-simd-threaded.wasm.gz', 3799557], wajah: [PF + 'models/wajah.onnx', 717783],
  orang: [PF + 'models/modnet-pasfoto.onnx', 7634111], benda: [new URL('u2netp.onnx', import.meta.url).href, 4574861],
};
const sesi = {}, janji = {};
let total = 0, dapat = 0, kini = 0;
async function unduh(k) {
  const [url, besar] = BERKAS[k]; total += besar;
  const res = await fetch(url); if (!res.ok) throw new Error('UNDUH');
  if (!res.body || !res.body.getReader) { const b = new Uint8Array(await res.arrayBuffer()); dapat += besar; return b; }
  const r = res.body.getReader(), pt = []; let n = 0;
  for (;;) { const { done, value } = await r.read(); if (done) break; pt.push(value); n += value.length; dapat += value.length; if (Date.now() - kini > 120) { kini = Date.now(); postMessage({ unduh: Math.min(1, dapat / total), total }); } }
  const h = new Uint8Array(n); let o = 0; for (const p of pt) { h.set(p, o); o += p.length; } return h;
}
function mesin() {
  return janji.wasm ??= (async () => {
    const gz = await unduh('wasm'); if (typeof DecompressionStream === 'undefined') throw new Error('BROWSER_LAMA');
    ort.env.logLevel = 'error'; ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 1) : 1;
    ort.env.wasm.wasmBinary = gz[0] === 0x1f && gz[1] === 0x8b ? new Uint8Array(await new Response(new Blob([gz]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()) : gz;
  })().catch((e) => { delete janji.wasm; throw e; });
}
function muat(k) { return janji[k] ??= (async () => { const [b] = await Promise.all([unduh(k), mesin()]); sesi[k] = await ort.InferenceSession.create(b, { executionProviders: ['wasm'], graphOptimizationLevel: 'all' }); })().catch((e) => { delete janji[k]; throw e; }); }

function iou(a, b) { const w = Math.max(0, Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1)), h = Math.max(0, Math.min(a.y2, b.y2) - Math.max(a.y1, b.y1)), i = w * h; return i / ((a.x2 - a.x1) * (a.y2 - a.y1) + (b.x2 - b.x1) * (b.y2 - b.y1) - i + 1e-6); }
async function cariWajah(d) { // d: gambar 320x240 RGBA
  await muat('wajah'); const n = 320 * 240, x = new Float32Array(3 * n);
  for (let i = 0, j = 0; i < n; i++, j += 4) { x[i] = (d[j] - 127) / 128; x[n + i] = (d[j + 1] - 127) / 128; x[2 * n + i] = (d[j + 2] - 127) / 128; }
  const r = await sesi.wajah.run({ input: new ort.Tensor('float32', x, [1, 3, 240, 320]) }), sk = r.scores.data, kt = r.boxes.data, c = [];
  for (let i = 0; i < sk.length / 2; i++) if (sk[2 * i + 1] > 0.72) c.push({ p: sk[2 * i + 1], x1: kt[4 * i] * 320, y1: kt[4 * i + 1] * 240, x2: kt[4 * i + 2] * 320, y2: kt[4 * i + 3] * 240 });
  c.sort((a, b) => b.p - a.p); const s = []; for (const k of c) if (s.every((z) => iou(z, k) < 0.3)) s.push(k); return s;
}
async function maskOrang(im, w, h) {
  await muat('orang'); const n = w * h, x = new Float32Array(3 * n);
  for (let i = 0, j = 0; i < n; i++, j += 4) { x[i] = im[j] / 127.5 - 1; x[n + i] = im[j + 1] / 127.5 - 1; x[2 * n + i] = im[j + 2] / 127.5 - 1; }
  return Float32Array.from((await sesi.orang.run({ input: new ort.Tensor('float32', x, [1, 3, h, w]) })).output.data);
}
async function maskBenda(im) { // 320x320
  await muat('benda'); const n = 320 * 320, x = new Float32Array(3 * n); let mx = 1; for (let j = 0; j < im.length; j += 4) mx = Math.max(mx, im[j], im[j + 1], im[j + 2]);
  for (let i = 0, j = 0; i < n; i++, j += 4) { x[i] = (im[j] / mx - 0.485) / 0.229; x[n + i] = (im[j + 1] / mx - 0.456) / 0.224; x[2 * n + i] = (im[j + 2] / mx - 0.406) / 0.225; }
  const r = await sesi.benda.run({ [sesi.benda.inputNames[0]]: new ort.Tensor('float32', x, [1, 3, 320, 320]) }), o = Float32Array.from(r[sesi.benda.outputNames[0]].data); let a = 1e9, b = -1e9;
  for (const v of o) { if (v < a) a = v; if (v > b) b = v; } for (let i = 0; i < o.length; i++) o[i] = (o[i] - a) / (b - a || 1); return o;
}

// ---------- merapikan tepi ----------
function kotakBlur(src, w, h, r) { // satu lintasan box blur dua arah
  const a = new Float32Array(w * h), b = new Float32Array(w * h), n = 1 / (2 * r + 1);
  const jalan = (s, d, w, h) => { for (let y = 0; y < h; y++) { const o = y * w; let m = s[o] * (r + 1); for (let i = 1; i <= r; i++) m += s[o + Math.min(w - 1, i)]; for (let x = 0; x < w; x++) { d[x * h + y] = m * n; m += s[o + Math.min(w - 1, x + r + 1)] - s[o + Math.max(0, x - r)]; } } };
  jalan(src, a, w, h); jalan(a, b, h, w); return b;
}
function perbesar(m, mw, mh, W, H) {
  const o = new Float32Array(W * H); for (let y = 0; y < H; y++) { const fy = Math.max(0, Math.min(mh - 1, (y + 0.5) * mh / H - 0.5)), y0 = fy | 0, y1 = Math.min(mh - 1, y0 + 1), ty = fy - y0; for (let x = 0; x < W; x++) { const fx = Math.max(0, Math.min(mw - 1, (x + 0.5) * mw / W - 0.5)), x0 = fx | 0, x1 = Math.min(mw - 1, x0 + 1), tx = fx - x0; o[y * W + x] = (m[y0 * mw + x0] * (1 - tx) + m[y0 * mw + x1] * tx) * (1 - ty) + (m[y1 * mw + x0] * (1 - tx) + m[y1 * mw + x1] * tx) * ty; } } return o;
}
function rapikan(rgba, p, W, H, r, eps) { // guided filter: tepi mask mengikuti tepi gambar
  const n = W * H, I = new Float32Array(n), Ip = new Float32Array(n), II = new Float32Array(n); for (let i = 0, j = 0; i < n; i++, j += 4) { const v = (rgba[j] * 0.299 + rgba[j + 1] * 0.587 + rgba[j + 2] * 0.114) / 255; I[i] = v; Ip[i] = v * p[i]; II[i] = v * v; }
  const mI = kotakBlur(I, W, H, r), mp = kotakBlur(p, W, H, r), mIp = kotakBlur(Ip, W, H, r), mII = kotakBlur(II, W, H, r), a = new Float32Array(n), b = new Float32Array(n);
  for (let i = 0; i < n; i++) { a[i] = (mIp[i] - mI[i] * mp[i]) / (mII[i] - mI[i] * mI[i] + eps); b[i] = mp[i] - a[i] * mI[i]; } const ma = kotakBlur(a, W, H, r), mb = kotakBlur(b, W, H, r), o = new Float32Array(n); for (let i = 0; i < n; i++) o[i] = ma[i] * I[i] + mb[i]; return o;
}
function warnaLatar(rgba, a, W, H) { // perkiraan warna latar di sekitar tepi, resolusi rendah
  const k = Math.max(1, Math.round(Math.max(W, H) / 220)), w = Math.ceil(W / k), h = Math.ceil(H / k), s = [0, 1, 2, 3].map(() => new Float32Array(w * h));
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x, b = 1 - a[i], t = b * b * b, o = ((y / k) | 0) * w + ((x / k) | 0); if (t < 0.02) continue; s[0][o] += rgba[i * 4] * t; s[1][o] += rgba[i * 4 + 1] * t; s[2][o] += rgba[i * 4 + 2] * t; s[3][o] += t; }
  const q = s.map((c) => kotakBlur(kotakBlur(c, w, h, 5), w, h, 5)), o = new Uint8ClampedArray(w * h * 4); for (let i = 0; i < w * h; i++) { const t = q[3][i] + 1e-4; o[i * 4] = q[0][i] / t; o[i * 4 + 1] = q[1][i] / t; o[i * 4 + 2] = q[2][i] / t; o[i * 4 + 3] = q[3][i] > 0.002 ? 255 : 0; } return { w, h, px: o };
}
onmessage = async (e) => {
  const d = e.data;
  try {
    if (d.cara === 'wajah') { postMessage({ id: d.id, hasil: await cariWajah(d.wajah) }); return; }
    if (d.cara === 'topeng') { const m = await maskOrang(d.orang.px, d.orang.w, d.orang.h), o = new Uint8ClampedArray(m.length); for (let i = 0; i < o.length; i++) o[i] = m[i] * 255; postMessage({ id: d.id, hasil: { a: o, w: d.orang.w, h: d.orang.h } }, [o.buffer]); return; }
    let jenis = d.jenis, wj = null;
    if (jenis === 'auto') { wj = await cariWajah(d.wajah); jenis = wj.length ? 'orang' : 'benda'; }
    postMessage({ tahap: 'pisah', jenis });
    const m = jenis === 'orang' ? await maskOrang(d.orang.px, d.orang.w, d.orang.h) : await maskBenda(d.benda), mw = jenis === 'orang' ? d.orang.w : 320, mh = jenis === 'orang' ? d.orang.h : 320, { w: W, h: H, px } = d.kerja;
    postMessage({ tahap: 'rapikan' });
    let p = perbesar(m, mw, mh, W, H); const kasar = p, r = Math.max(2, Math.round(Math.max(W / mw, H / mh) * (jenis === 'orang' ? 2.2 : 3))); p = rapikan(px, p, W, H, r, jenis === 'orang' ? 3e-4 : 1.2e-3);
    const o = new Uint8ClampedArray(W * H), f = new Float32Array(W * H); for (let i = 0; i < o.length; i++) { const k = kasar[i], v = k > 0.985 ? Math.max(p[i], k) : k < 0.015 ? Math.min(p[i], k) : p[i], z = Math.max(0, Math.min(1, (v - 0.07) / 0.86)); f[i] = z; o[i] = z * 255; }
    const lt = warnaLatar(px, f, W, H); postMessage({ id: d.id, hasil: { a: o, w: W, h: H, latar: lt, jenis } }, [o.buffer, lt.px.buffer]);
  } catch (x) { postMessage({ id: d.id, galat: String(x && x.message || x) }); }
};
