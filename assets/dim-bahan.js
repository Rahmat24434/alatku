/* Dimensiku: bahan berlapis dan cahaya lingkungan. Butuh tiga.js dan dim-bentuk.js. */
(function (w) {
  'use strict';
  const T = w.TIGA, D = w.DIM, PI = Math.PI, max = Math.max, min = Math.min, V3 = T.Vector3, warna = D.warna = h => new T.Color(h || '#ffffff');

  // ======================= cahaya lingkungan =======================
  // a: atas, h: cakrawala, b: bawah, kt: panel lampu [arah°, tinggi°, setengah lebar, setengah tinggi, terang, warna, lembut]
  // tr: terang rata-rata bidang putih yang menghadap ke atas, supaya semua suasana punya pajanan yang wajar
  const L = (n, tr, a, h, b, kt, mt) => ({ n, tr, a, h, b, kt, mt });
  D.CAHAYA = {
    studio: L('Studio lembut', 0.76, '#ffffff', '#f0f2f6', '#dcd6cf', [[-38, 44, 0.3, 0.26, 11, '#ffffff', 0.16], [104, 26, 0.13, 0.55, 9, '#ffffff', 0.14], [-146, 22, 0.24, 0.44, 4, '#eaf0ff', 0.3], [20, 84, 0.5, 0.3, 3, '#ffffff', 0.35]], { az: -36, el: 50, k: 1.75, w: '#fff3e4', lb: 0.42 }),
    siang: L('Siang cerah', 0.5, '#6fa8ff', '#eaf3ff', '#a89e8a', [[-30, 56, 0.12, 0.12, 60, '#fff4dc', 0.5], [150, 40, 0.7, 0.4, 1.2, '#ffffff', 0.5]], { az: -30, el: 52, k: 2.5, w: '#fff1d6', lb: 0.1 }),
    senja: L('Senja', 0.42, '#6a6fc4', '#ffb27a', '#7a5a5c', [[-62, 14, 0.24, 0.16, 34, '#ffb469', 0.5], [110, 30, 0.4, 0.6, 2.2, '#a7b4ff', 0.4]], { az: -62, el: 22, k: 2.4, w: '#ffae6a', lb: 0.3 }),
    malam: L('Malam neon', 0.2, '#1a2250', '#2a2a5c', '#121222', [[-58, 22, 0.16, 0.8, 26, '#ff3f9e', 0.2], [72, 22, 0.16, 0.8, 26, '#22b8ff', 0.2], [180, 60, 0.7, 0.4, 3, '#8f7dff', 0.4]], { az: -20, el: 60, k: 0.5, w: '#a9b4ff', lb: 0.5 }),
    putih: L('Putih bersih', 0.8, '#ffffff', '#f3f5f8', '#dcdee2', [[-40, 55, 0.6, 0.5, 4, '#ffffff', 0.5], [90, 30, 0.4, 0.7, 3, '#ffffff', 0.5]], { az: -40, el: 58, k: 1.1, w: '#ffffff', lb: 0.7 }),
    pagi: L('Pagi hangat', 0.5, '#bcd4ff', '#ffe3c2', '#a58f78', [[-70, 26, 0.24, 0.24, 26, '#ffdcae', 0.4], [100, 34, 0.4, 0.7, 2.4, '#e2ecff', 0.4]], { az: -66, el: 34, k: 2.2, w: '#ffdcae', lb: 0.35 }),
    dramatis: L('Dramatis', 0.17, '#22262e', '#14161b', '#08090b', [[-72, 36, 0.16, 0.6, 30, '#ffffff', 0.15], [105, 16, 0.08, 0.9, 26, '#dbe6ff', 0.1]], { az: -72, el: 40, k: 2.3, w: '#ffffff', lb: 0.2 }),
    permen: L('Permen', 0.6, '#ffd3ec', '#ffe9c9', '#c3b0e6', [[-45, 44, 0.36, 0.36, 13, '#fff1f7', 0.3], [115, 26, 0.24, 0.62, 8, '#c5e3ff', 0.25], [-150, 20, 0.3, 0.6, 4, '#ffc6e2', 0.3]], { az: -40, el: 48, k: 1.6, w: '#fff0e2', lb: 0.45 }),
    perak: L('Ruang pamer', 0.5, '#e9edf4', '#5c6470', '#2c3037', [[-60, 40, 0.12, 1, 22, '#ffffff', 0.06], [-20, 40, 0.06, 1, 18, '#ffffff', 0.06], [60, 36, 0.2, 0.7, 18, '#ffffff', 0.08], [180, 30, 0.7, 0.2, 8, '#ffffff', 0.1], [0, 86, 0.8, 0.24, 10, '#ffffff', 0.12]], { az: -50, el: 50, k: 1.5, w: '#ffffff', lb: 0.3 }),
    hutan: L('Rindang', 0.46, '#cfe8b8', '#e9f2cc', '#5b5a38', [[-35, 60, 0.18, 0.18, 26, '#fff6cf', 0.5], [120, 30, 0.6, 0.6, 1.6, '#d3f0c4', 0.5]], { az: -35, el: 56, k: 2.1, w: '#fff2c9', lb: 0.5 }),
  };
  const arah = (az, el) => { const a = az * PI / 180, e = el * PI / 180; return new V3(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)); }; D.arah = arah;
  const lum = c => c.r * 0.2126 + c.g * 0.7152 + c.b * 0.0722;
  const siapLingk0 = (q, pt) => ({ a: warna(q.a), h: warna(q.h), b: warna(q.b), kt: q.kt.map(k => { const c = arah(k[0] + (pt || 0), k[1]), r = new V3(0, 1, 0).cross(c); if (r.lengthSq() < 1e-4) r.set(1, 0, 0); r.normalize(); return { c, r, u: c.clone().cross(r).normalize(), a: k[2], b: k[3], w: warna(k[5]).multiplyScalar(k[4]), s: k[6] }; }) });
  const hls = (a, b, x) => { const t = max(0, min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  function radiansi(Q, d, o) { const t = d.y, p = t > 0 ? Math.pow(t, 0.55) : Math.pow(-t, 0.45), k = t > 0 ? Q.a : Q.b; o.r = Q.h.r + (k.r - Q.h.r) * p; o.g = Q.h.g + (k.g - Q.h.g) * p; o.b = Q.h.b + (k.b - Q.h.b) * p; for (const z of Q.kt) { const c = d.dot(z.c); if (c <= 0.02) continue; const x = Math.abs(d.dot(z.r) / c), y = Math.abs(d.dot(z.u) / c), m = (1 - hls(z.a - z.s * z.a, z.a + z.s * z.a, x)) * (1 - hls(z.b - z.s * z.b, z.b + z.s * z.b, y)); o.r += z.w.r * m; o.g += z.w.g * m; o.b += z.w.b * m; } return o; }
  const siapLingk = (q, pt) => { const Q = siapLingk0(q, pt); if (!q.fk) { const c = { r: 0, g: 0, b: 0 }, d = new V3(); let e = 0; for (let j = 0; j < 40; j++) { const v = PI / 2 * (j + 0.5) / 40, dw = Math.cos(v) * (PI / 80) * (2 * PI / 80); for (let i = 0; i < 80; i++) { const a = (i + 0.5) / 80 * 2 * PI; d.set(Math.sin(a) * Math.cos(v), Math.sin(v), Math.cos(a) * Math.cos(v)); e += lum(radiansi(Q, d, c)) * d.y * dw; } } q.fk = (q.tr || 0.5) / (e / PI); } Q.a.multiplyScalar(q.fk); Q.h.multiplyScalar(q.fk); Q.b.multiplyScalar(q.fk); Q.kt.forEach(k => k.w.multiplyScalar(q.fk)); return Q; };
  // peta arah cahaya untuk pengambilan contoh sesuai terangnya
  D.contohLangit = function (nama, pt) { const Q = siapLingk(D.CAHAYA[nama] || D.CAHAYA.studio, pt), W = 96, H = 48, cdf = new Float64Array(W * H), c = { r: 0, g: 0, b: 0 }, d = new V3(); let s = 0; const atas = { r: 0, g: 0, b: 0 }; for (let j = 0; j < H; j++) { const e = PI * ((j + 0.5) / H - 0.5), dw = Math.cos(e) * (PI / H) * (2 * PI / W); for (let i = 0; i < W; i++) { const a = (i + 0.5) / W * 2 * PI; d.set(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)); radiansi(Q, d, c); s += lum(c) * dw; cdf[j * W + i] = s; if (d.y > 0) { atas.r += c.r * d.y * dw; atas.g += c.g * d.y * dw; atas.b += c.b * d.y * dw; } } }
    return { atas, ambil(u, v, u2, o) { const t = u * s; let a = 0, b = W * H - 1; while (a < b) { const m = (a + b) >> 1; if (cdf[m] < t) a = m + 1; else b = m; } const j = Math.floor(a / W), i = a % W, e = PI * ((j + v) / H - 0.5), g = (i + u2) / W * 2 * PI; o.d.set(Math.sin(g) * Math.cos(e), Math.sin(e), Math.cos(g) * Math.cos(e)); radiansi(Q, o.d, c); const k = s / max(1e-5, lum(c)); o.w.setRGB(c.r * k, c.g * k, c.b * k); return o; } }; };
  const GL_L = 'uniform vec3 uA,uH,uB; uniform vec4 uC[8]; uniform vec4 uR[8]; uniform vec4 uU[8]; uniform vec3 uW[8]; uniform int uN; vec3 lingk(vec3 d){ float t=d.y; vec3 o=mix(uH,t>0.?uA:uB,t>0.?pow(t,.55):pow(-t,.45)); for(int i=0;i<uN;i++){ float c=dot(d,uC[i].xyz); if(c<=.02) continue; float x=abs(dot(d,uR[i].xyz)/c),y=abs(dot(d,uU[i].xyz)/c),a=uR[i].w,b=uU[i].w,s=uC[i].w; o+=uW[i]*(1.-smoothstep(a-s*a,a+s*a,x))*(1.-smoothstep(b-s*b,b+s*b,y)); } return o; }';
  D.buatLingkungan = function (R, nama, pt) { const Q = siapLingk(D.CAHAYA[nama] || D.CAHAYA.studio, pt), n = Q.kt.length, is = f => { const o = []; for (let i = 0; i < 8; i++) o.push(i < n ? f(Q.kt[i]) : new T.Vector4()); return o; }, m = new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, toneMapped: false, uniforms: { uA: { value: Q.a }, uH: { value: Q.h }, uB: { value: Q.b }, uN: { value: n }, uC: { value: is(k => new T.Vector4(k.c.x, k.c.y, k.c.z, k.s)) }, uR: { value: is(k => new T.Vector4(k.r.x, k.r.y, k.r.z, k.a)) }, uU: { value: is(k => new T.Vector4(k.u.x, k.u.y, k.u.z, k.b)) }, uW: { value: Array.from({ length: 8 }, (_, i) => (i < n ? new V3(Q.kt[i].w.r, Q.kt[i].w.g, Q.kt[i].w.b) : new V3())) } }, vertexShader: 'varying vec3 vD; void main(){ vD=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }', fragmentShader: GL_L + ' varying vec3 vD; void main(){ gl_FragColor=vec4(lingk(normalize(vD)),1.); }' }), s = new T.Scene(), b = new T.Mesh(new T.SphereGeometry(5, 48, 32), m); s.add(b); const P = new T.PMREMGenerator(R), t = P.fromScene(s, 0, 0.1, 20); P.dispose(); b.geometry.dispose(); m.dispose(); return t; };

  // ======================= bahan =======================
  const BD = D.BAHAN_AWAL = { w: '#ff7a59', k: 0.45, l: 0, x: 0, xk: 0.1, tb: 0, te: 0.8, io: 1.45, bu: 0, buw: '#ffffff', pl: 0, n: 0, nw: '', a: 1, rj: '', rs: 6, rk: 0.4, kt: 0, dt: 0, lp: [], tg: 0, tgw: '#1d1a22' };
  D.lengkapBahan = m => Object.assign({}, BD, m);
  // bahan siap pakai; warna benda dipertahankan kecuali bahannya memang berwarna tetap
  const B = (n, q, c) => ({ n, q, c });
  D.BAHAN = {
    doff: B('Plastik doff', { k: 0.55 }), mengilap: B('Plastik mengilap', { k: 0.2, x: 0.8, xk: 0.06 }), lilin: B('Tanah liat', { k: 0.82, rj: 'bintik', rs: 5, rk: 0.35 }), karet: B('Karet', { k: 0.68, bu: 0.35 }),
    keramik: B('Keramik', { k: 0.28, x: 1, xk: 0.03 }), kertas: B('Kertas', { k: 0.95, rj: 'pasir', rs: 26, rk: 0.12 }), kain: B('Kain', { k: 0.95, bu: 0.8, rj: 'anyam', rs: 16, rk: 0.7 }), beludru: B('Beludru', { k: 0.9, bu: 1 }),
    emas: B('Emas', { l: 1, k: 0.22, w: '#f4b63a' }, 1), perak: B('Perak', { l: 1, k: 0.2, w: '#e4e7ec' }, 1), tembaga: B('Tembaga', { l: 1, k: 0.26, w: '#e08a5c' }, 1), krom: B('Krom', { l: 1, k: 0.04, w: '#f4f6fa' }, 1),
    logam: B('Logam warna', { l: 1, k: 0.28 }), sikat: B('Logam sikat', { l: 1, k: 0.36, rj: 'serat', rs: 10, rk: 0.35, w: '#c9ced6' }, 1), cat: B('Cat mobil', { l: 0.55, k: 0.34, x: 1, xk: 0.02 }),
    kaca: B('Kaca bening', { tb: 1, k: 0.02, io: 1.45, te: 0.5, w: '#ffffff' }, 1), kacawarna: B('Kaca warna', { tb: 1, k: 0.04, io: 1.45, te: 1.1 }), buram: B('Kaca buram', { tb: 1, k: 0.42, io: 1.3, te: 0.9 }), jeli: B('Jeli', { tb: 0.72, k: 0.16, io: 1.35, te: 1.6, x: 1, xk: 0.05 }), es: B('Es', { tb: 0.9, k: 0.22, io: 1.31, te: 0.7, rj: 'retak', rs: 2.4, rk: 0.35, w: '#d9f1ff' }, 1),
    kayu: B('Kayu', { k: 0.62, x: 0.12, xk: 0.4, w: '#c98b52', rj: 'serat', rs: 7, rk: 0.12, lp: [{ j: 'kayu', a: '#e0ab6c', b: '#a4642f', s: 1.6 }] }, 1), marmer: B('Marmer', { k: 0.18, x: 0.8, xk: 0.05, w: '#f3f1ee', lp: [{ j: 'bising', a: '#f6f4f1', b: '#8d8f98', s: 1.3, tj: 0.82, pt: 1.7, gs: -0.34 }] }, 1), batu: B('Batu', { k: 0.92, rj: 'bintik', rs: 7, rk: 0.8, w: '#9aa0a8', lp: [{ j: 'bising', a: '#aeb4bb', b: '#7b8088', s: 3, tj: 0.3 }] }, 1), beton: B('Beton', { k: 0.95, rj: 'pasir', rs: 14, rk: 0.35, w: '#c3c5c6' }, 1), pasir: B('Pasir', { k: 1, rj: 'pasir', rs: 20, rk: 0.6, w: '#ecd09a' }, 1), cokelat: B('Cokelat', { k: 0.34, x: 0.35, xk: 0.25, w: '#5a3322' }, 1),
    neon: B('Neon menyala', { n: 3.4, k: 0.4 }), hologram: B('Hologram', { l: 1, k: 0.18, w: '#dfe3ee', lp: [{ j: 'pelangi', o: 0.85, s: 1.3, d: 0.5, k: 0.5 }] }, 1), mutiara: B('Mutiara', { k: 0.22, pl: 1, x: 1, xk: 0.08, w: '#fbf4f1' }, 1), gliter: B('Gliter', { k: 0.42, x: 0.5, lp: [{ j: 'kilau', a: '#ffffff', s: 34, k: 2.6 }] }),
    kartun: B('Kartun', { kt: 2, tg: 0.028 }), kartunhalus: B('Kartun tiga nada', { kt: 3, tg: 0 }), poligon: B('Lipatan kertas', { k: 0.85, dt: 1 }), senja: B('Gradasi', { k: 0.42, x: 0.3, lp: [{ j: 'gradasi', a: '#ff5f8f', b: '#ffc65c', sb: 'y' }] }),
  };
  // yang direset saat bahan siap pakai diterapkan
  D.pakaiBahan = (m, id) => { const b = D.BAHAN[id], o = Object.assign({}, BD, { w: m.w || BD.w }, b.q); if (!b.c && m.w) o.w = m.w; o.lp = (b.q.lp || []).map(l => Object.assign({}, l)); return o; };

  const GLU = `
float dHs(ivec3 p){ uvec3 q=uvec3(p); uint h=q.x*374761393u+q.y*668265263u+q.z*1274126177u; h=(h^(h>>13u))*1274126177u; return float((h^(h>>16u))&0xffffu)/32767.5-1.; }
float dN(vec3 x){ ivec3 i=ivec3(floor(x)); vec3 f=fract(x); f=f*f*f*(f*(f*6.-15.)+10.); return mix(mix(mix(dHs(i),dHs(i+ivec3(1,0,0)),f.x),mix(dHs(i+ivec3(0,1,0)),dHs(i+ivec3(1,1,0)),f.x),f.y),mix(mix(dHs(i+ivec3(0,0,1)),dHs(i+ivec3(1,0,1)),f.x),mix(dHs(i+ivec3(0,1,1)),dHs(i+ivec3(1,1,1)),f.x),f.y),f.z); }
float dF(vec3 p){ float a=0.,k=.54; for(int i=0;i<4;i++){ a+=dN(p)*k; p=p*2.03+vec3(11.3,5.1,7.7); k*=.5; } return a; }
float dVo(vec3 x,out float d2){ ivec3 p=ivec3(floor(x)); vec3 f=fract(x); float a=9.,b=9.; for(int k=-1;k<=1;k++)for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ ivec3 g=ivec3(i,j,k),q=p+g; vec3 r=vec3(g)+vec3(dHs(q),dHs(q+ivec3(57,11,3)),dHs(q+ivec3(7,113,29)))*.42+.5-f; float d=dot(r,r); if(d<a){b=a;a=d;}else if(d<b)b=d; } d2=sqrt(b); return sqrt(a); }
vec3 dMx(vec3 a,vec3 b,float t){ return pow(mix(pow(max(a,vec3(0.)),vec3(.4545)),pow(max(b,vec3(0.)),vec3(.4545)),t),vec3(2.2)); }
vec2 dBd(vec3 p,vec3 n){ vec3 a=abs(n); return a.y>a.x&&a.y>a.z?p.xz:a.x>a.z?vec2(p.z*sign(n.x+1e-5)*-1.,p.y):vec2(p.x*sign(n.z+1e-5),p.y); }
`;
  // tinggi permukaan untuk kesan timbul
  const RLF = { bintik: 'return dF(p)*.09;', pasir: 'return dN(p*2.)*.05+dN(p*5.)*.025;', serat: 'return dN(p*vec3(.5,9.,9.))*.03+dN(p*vec3(1.,22.,22.))*.015;', anyam: 'vec2 k=dBd(p,vDN)*3.14159; return (sin(k.x)*cos(k.y*.5)*cos(k.y*.5)+sin(k.y)*cos(k.x*.5)*cos(k.x*.5))*.05;', kulit: 'float b; float a=dVo(p,b); return smoothstep(0.,.35,b-a)*.05;', retak: 'float b; float a=dVo(p+dF(p*.8)*.6,b); return smoothstep(0.,.08,b-a)*.05;', ombak: 'return sin(p.y*3.+dN(p*.7)*2.)*.06;' };
  D.RELIEF = [['', 'Halus'], ['bintik', 'Tanah liat'], ['pasir', 'Berpasir'], ['serat', 'Serat'], ['anyam', 'Anyaman'], ['kulit', 'Kulit'], ['retak', 'Retak'], ['ombak', 'Bergelombang']];
  D.CAMPUR = [['', 'Biasa'], ['kali', 'Kalikan'], ['layar', 'Layar'], ['timpa', 'Timpa'], ['tambah', 'Tambah']];
  const CMP = { '': 'mix(dw,c,a)', kali: 'mix(dw,dw*c,a)', layar: 'mix(dw,1.-(1.-min(dw,vec3(1.)))*(1.-c),a)', timpa: 'mix(dw,mix(2.*dw*c,1.-2.*(1.-dw)*(1.-c),step(.5,dw)),a)', tambah: 'dw+c*a' };
  D.LAPISAN = { gradasi: 'Gradasi', rim: 'Cahaya tepi', pola: 'Motif', bising: 'Corak alami', gambar: 'Gambar atau foto', pelangi: 'Pelangi', kilau: 'Gliter', kayu: 'Serat kayu' };
  D.lapisanAwal = j => ({ gradasi: { j, a: '#ff5f8f', b: '#ffc65c', c: '', sb: 'y', gs: 0, tj: 0, o: 1 }, rim: { j, a: '#ffffff', k: 1, l: 2.6, o: 0.9 }, pola: { j, m: 'garis', a: '#ffffff', s: 4, tb: 0.5, pt: 0, tm: 'sisi', o: 1 }, bising: { j, a: '#ffffff', b: '#5a7dff', s: 1.6, tj: 0.3, pt: 0.6, gs: 0, o: 1 }, gambar: { j, g: '', tm: 'depan', s: 1, x: 0, y: 0, pt: 0, ul: 0, o: 1 }, pelangi: { j, s: 1.2, d: 0.6, k: 0.5, o: 0.8 }, kilau: { j, a: '#ffffff', s: 34, k: 2.4, o: 1 }, kayu: { j, a: '#e0ab6c', b: '#a4642f', s: 1.6, o: 1 } })[j];
  const TMP = { sisi: 'dBd(p-uPs,vDN)', keliling: 'vec2(atan(p.x-uPs.x,p.z-uPs.z)/6.28318*max(1.,floor(3.14159*(uUk.x+uUk.z)*.5+.5)),p.y-uPs.y)', depan: '(p-uPs).xy', atas: '(p-uPs).xz', uv: 'vDU*uUk.xy' };
  const PL = { garis: 'float v=k.y; float s=abs(fract(v)-.5)*2.,f=fwidth(v)*2.; t=smoothstep(1.-P.y-f,1.-P.y+f,s);', catur: 'vec2 g=abs(fract(k*.5)-.5)*2.-.5,f=fwidth(k); vec2 q=clamp(g/max(f,vec2(1e-4))+.0,-.5,.5); t=.5-2.*q.x*q.y;', titik: 'vec2 g=k; g.x+=.5*mod(floor(g.y),2.); vec2 q=fract(g)-.5; float r=P.y*.48,d=length(q),f=fwidth(k.x)+fwidth(k.y); t=1.-smoothstep(r-f*.6,r+f*.6,d);', kisi: 'vec2 s=abs(fract(k)-.5)*2.,f=fwidth(k)*2.; vec2 q=smoothstep(1.-P.y*.5-f,1.-P.y*.5+f,s); t=max(q.x,q.y);', gelombang: 'float v=k.y+sin(k.x*6.28318)*.22; float s=abs(fract(v)-.5)*2.,f=fwidth(v)*2.; t=smoothstep(1.-P.y-f,1.-P.y+f,s);', zigzag: 'float v=k.y+abs(fract(k.x)-.5); float s=abs(fract(v)-.5)*2.,f=fwidth(k.y)*2.8; t=smoothstep(1.-P.y-f,1.-P.y+f,s);', bata: 'vec2 g=k*vec2(.5,1.); g.x+=.5*mod(floor(g.y),2.); vec2 q=min(fract(g),1.-fract(g))*vec2(2.,1.); float f=fwidth(k.x)+fwidth(k.y); t=1.-smoothstep(P.y*.14-f*.5,P.y*.14+f*.5,min(q.x,q.y));', segitiga: 'vec2 g=vec2(k.x-k.y*.57735,k.y*1.1547); vec2 q=fract(g); float f=(fwidth(k.x)+fwidth(k.y))*.7; t=smoothstep(-f,f,q.x+q.y-1.);' };
  D.MOTIF = [['garis', 'Garis'], ['catur', 'Papan catur'], ['titik', 'Polkadot'], ['kisi', 'Kotak-kotak'], ['gelombang', 'Ombak'], ['zigzag', 'Zigzag'], ['bata', 'Bata'], ['segitiga', 'Segitiga']];
  function kodeLapis(q, i) { const P = 'uP' + i, k = { gradasi: `float t=${q.sb === 'pusat' ? `length((p-uPs)/uUk*2.)*.62` : `dot(p-uPs,uQ${i}.xyz)+.5`}; t=clamp((t-.5+P.x)/(1.001-P.y)+.5,0.,1.); t=t*t*(3.-2.*t)*.35+t*.65; c=${q.c ? `t<.5?dMx(uA${i},uC${i},t*2.):dMx(uC${i},uB${i},t*2.-1.)` : `dMx(uA${i},uB${i},t)`};`, rim: `c=uA${i}; a=clamp(pow(1.-saturate(dot(normal,normalize(vViewPosition))),P.y)*P.x,0.,1.);`, pola: `vec2 k=${TMP[q.tm || 'sisi']}*P.x; float cg=cos(P.z),sg=sin(P.z); k=mat2(cg,sg,-sg,cg)*k; float t=0.; ${PL[q.m] || PL.garis} c=uA${i}; a=t;`, bising: `vec3 s=p*P.x+uQ${i}.xyz; if(P.z>0.) s+=P.z*vec3(dF(s*.6+3.1),dF(s*.6+17.),dF(s*.6+41.)); float t=smoothstep(.5-P.y,.5+P.y,dF(s)*.8+.5+P.w); c=dMx(uA${i},uB${i},t);`, gambar: `vec2 k=${q.tm === 'keliling' ? 'vec2(atan(p.x-uPs.x,p.z-uPs.z)/6.28318+.5,(p.y-uPs.y)/uUk.y+.5)' : q.tm === 'uv' ? 'vDU' : q.tm === 'atas' ? '(p-uPs).xz/uUk.xz*vec2(1.,-1.)+.5' : q.tm === 'sisi' ? '(dBd(p-uPs,vDN)/uQ' + i + '.x)+.5' : '(p-uPs).xy/uUk.xy+.5'}; k=(k-.5-uQ${i}.yz)*vec2(${q.tm === 'depan' || q.tm === 'atas' || q.tm === 'keliling' ? `uQ${i}.w` : '1.'},1.)/P.x; float cg=cos(P.z),sg=sin(P.z); k=mat2(cg,sg,-sg,cg)*k+.5; vec4 g=texture2D(uT${i},k); c=g.rgb/max(g.a,.001); a=g.a; ${q.ul ? '' : 'vec2 b=step(vec2(0.),k)*step(k,vec2(1.)); a*=b.x*b.y;'} ${q.tm === 'depan' ? 'a*=smoothstep(-.05,.25,vDN.z);' : q.tm === 'atas' ? 'a*=smoothstep(-.05,.25,vDN.y);' : ''}`, pelangi: `float t=dot(normal,normalize(vViewPosition))*P.x+dF(p*P.y+uQ${i}.xyz)*P.z; c=pow(.52+.48*cos(6.28318*(t+vec3(0.,.33,.67))),vec3(1.6));`, kilau: `vec3 s=p*P.x; vec3 g=floor(s); vec3 r=normalize(vec3(dHs(ivec3(g)),dHs(ivec3(g)+ivec3(31,7,3)),dHs(ivec3(g)+ivec3(5,71,19)))+1e-4); vec3 vv=normalize(vViewPosition); float d=pow(saturate(dot(reflect(-vv,normalize(normal+r*.55)),normalize(vec3(.3,.8,.6)))),42.)*step(.1,dHs(ivec3(g)+ivec3(3,3,91))); float f=length(fract(s)-.5); d*=1.-smoothstep(.2,.5,f); c=uA${i}; a=clamp(d*P.y,0.,1.); em=d*P.y*1.6;`, kayu: `vec3 s=p*P.x; float g=dF(s*vec3(.55,.5,.55)); float r=length(s.xy*vec2(.55,1.6)+vec2(0.,g*.7))+dF(s*vec3(.4,6.,6.))*.06; float t=fract(r*3.4); t=smoothstep(0.,.8,t)*(1.-smoothstep(.86,1.,t)); t=clamp(t*.75+.25*(dN(s*vec3(1.,26.,26.))*.5+.5),0.,1.); c=dMx(uA${i},uB${i},t);` }[q.j]; return `{ vec3 p=vDP,c=vec3(1.); vec4 P=${P}; float a=1.,em=0.; ${k} a*=uO${i}; vec3 dw=diffuseColor.rgb; diffuseColor.rgb=${CMP[q.cm || ''] || CMP['']}; totalEmissiveRadiance+=c*a*(uE${i}+em); }\n`; }
  const setan = (u, k, v) => { if (u[k]) { const z = u[k].value; if (z && z.copy && v && v.copy) z.copy(v); else u[k].value = v; } else u[k] = { value: v }; };
  const rd = PI / 180;

  // seragam yang dipakai bersama oleh semua bahan satu mesin
  D.seragamBersama = () => ({ uHl: { value: 0 }, uAm: { value: 0.26 }, uAk: { value: 0.75 }, uJb: { value: 0.01 }, uNb: { value: 12 }, uAc: { value: new T.Vector2() }, uLw: { value: new T.Vector3() } });
  const kunciBahan = m => [m.kt, m.rj, m.lp.map(q => [q.j, q.cm || '', q.sb === 'pusat' ? 'p' : '', q.c ? 1 : 0, q.m || '', q.tm || '', q.ul || 0].join(',')).join(';')].join('|');
  D.buatBahan = function (GS, ops) {
    const m = new T.MeshPhysicalMaterial(), U = { uPs: { value: new V3() }, uUk: { value: new V3(1, 1, 1) }, uRl: { value: new T.Vector2() } }; m.userData = { U, kn: '' }; ops = ops || {}; let L0 = null; m.customProgramCacheKey = () => m.userData.kn;
    m.onBeforeCompile = s => { Object.assign(s.uniforms, U, GS); const q = L0, vk = 'varying vec3 vDP; varying vec3 vDN; varying vec2 vDU;\n';
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + vk + '#ifdef DIM_ASAL\nattribute vec3 asal;\n#endif\n').replace('#include <begin_vertex>', '#include <begin_vertex>\n#ifdef DIM_ASAL\nvDP=asal;\n#else\nvDP=position;\n#endif\nvDN=normal; vDU=uv;');
      let f = s.fragmentShader; const lp = q.lp.map((l, i) => `uniform vec3 uA${i},uB${i},uC${i}; uniform vec4 uP${i},uQ${i}; uniform float uO${i},uE${i};${l.j === 'gambar' ? ` uniform sampler2D uT${i};` : ''}`).join('\n');
      f = f.replace('#include <common>', '#include <common>\n' + vk + 'uniform vec3 uPs,uUk; uniform vec2 uRl,uAc; uniform float uHl,uAm,uAk,uJb; uniform vec3 uLw; uniform int uNb;\n' + lp + GLU + (q.rj ? `float dRl(vec3 p){ ${RLF[q.rj]} }\n` : ''));
      f = f.replace('#include <shadowmap_pars_fragment>', `#include <shadowmap_pars_fragment>
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
float dLangit(){ vec3 s=vDirectionalShadowCoord[0].xyz/vDirectionalShadowCoord[0].w; s.z+=directionalLightShadows[0].shadowBias; if(s.x<0.||s.x>1.||s.y<0.||s.y>1.||s.z>1.) return 1.; float ph=interleavedGradientNoise(gl_FragCoord.xy+uAc)*PI2,t=0.; for(int i=0;i<uNb;i++) t+=texture(directionalShadowMap[0],vec3(s.xy+vogelDiskSample(i,uNb,ph)*uJb,s.z)); return t/float(uNb); }
#endif`);
      if (q.rj) f = f.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n{ vec3 p=vDP*uRl.x,dx=dFdx(p),dy=dFdy(p); float h=dRl(p),k=uRl.y/uRl.x*(1.-smoothstep(.35,1.4,max(length(dx),length(dy)))); vec2 dh=vec2(dRl(p+dx)-h,dRl(p+dy)-h)*k*6.; vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),r1=cross(sy,normal),r2=cross(normal,sx); float dt=dot(sx,r1)*faceDirection; vec3 gr=sign(dt)*(dh.x*r1+dh.y*r2); normal=normalize(abs(dt)*normal-gr); }`);
      f = f.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + q.lp.map(kodeLapis).join(''));
      f = f.replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>
{ float dv=1.;
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
 if(receiveShadow) dv=dLangit();
#endif
 vec3 lm=vec3(.2126,.7152,.0722); radiance*=1.+metalnessFactor*.95;
 if(uHl>.5){
#if NUM_DIR_LIGHTS > 0
  float nl=saturate(dot(geometryNormal,directionalLights[0].direction)),r=dot(uLw,lm)*nl*dv/(dot(irradiance,lm)+1e-4),o=mix(1.,r,.82); reflectedLight.directDiffuse+=uLw*nl*dv*(1.-uAm)*BRDF_Lambert(material.diffuseContribution);
  irradiance*=uAm; radiance*=o; clearcoatRadiance*=o;
#endif
 } else { float ny=(viewMatrix*vec4(0.,1.,0.,0.)).x*geometryNormal.x+(viewMatrix*vec4(0.,1.,0.,0.)).y*geometryNormal.y+(viewMatrix*vec4(0.,1.,0.,0.)).z*geometryNormal.z,o=mix(1.,dv,uAk*(ny*.4+.6)); irradiance*=o; radiance*=mix(1.,o,.75); clearcoatRadiance*=mix(1.,o,.75); }
}`);
      f = f.replace('#include <lights_fragment_begin>', 'float dR0=material.roughness; if(uHl>.5) material.roughness=max(dR0,.17);\n#ifdef USE_CLEARCOAT\nfloat dR1=material.clearcoatRoughness; if(uHl>.5) material.clearcoatRoughness=max(dR1,.17);\n#endif\n#include <lights_fragment_begin>\nmaterial.roughness=dR0;\n#ifdef USE_CLEARCOAT\nmaterial.clearcoatRoughness=dR1;\n#endif');
      f = f.replace('#include <transmission_fragment>', `#include <transmission_fragment>
#ifdef USE_TRANSMISSION
 { float ft=dot(attenuationDistance>1e6?vec3(1.):exp(log(max(attenuationColor,vec3(.004)))*material.thickness/attenuationDistance),vec3(.3333))*dot(material.diffuseContribution,vec3(.3333)); float ks=clamp((1.-transmitted.a)/max(ft,.04),0.,1.)*material.transmission; if(ks>.001){ float nv=saturate(dot(normal,normalize(vViewPosition))); vec3 tn=attenuationDistance>1e6?vec3(1.):attenuationColor; float mx=max(tn.r,max(tn.g,tn.b)),mn=min(tn.r,min(tn.g,tn.b)),at=clamp((1.-mn)*(.62+.38*(1.-nv)),0.,.94),ar=pow(1.-nv,2.6)*.5*(1.-material.roughness*.4),ab=material.roughness*.35; ab*=1.-at; vec3 C=tn/max(mx,.01)*.8*at+(1.-at)*(ab*vec3(.92)+(1.-ab)*ar*mix(vec3(.2,.25,.32),tn*.3,.6)); totalDiffuse+=C*ks; material.transmissionAlpha=1.-ks*(1.-clamp(at+(1.-at)*(ab+(1.-ab)*ar),0.,1.)); } }
#endif`).replace('#include <opaque_fragment>', `#include <opaque_fragment>
#ifdef USE_TRANSMISSION
 gl_FragColor.a=max(gl_FragColor.a,clamp(max(gl_FragColor.r,max(gl_FragColor.g,gl_FragColor.b))*.95,0.,1.));
#endif`);
      if (q.kt) f = f.replace('#include <opaque_fragment>', `{ float bs=1.; vec3 lj=normalize(vec3(.3,.8,.5));
#if NUM_DIR_LIGHTS > 1
 lj=directionalLights[1].direction;
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 1
 if(receiveShadow) bs=getShadow(directionalShadowMap[1],directionalLightShadows[1].shadowMapSize,1.,directionalLightShadows[1].shadowBias,1.,vDirectionalShadowCoord[1]);
#endif
#endif
 float l=dot(normal,lj)*.5+.5; vec3 b=diffuseColor.rgb,g=b*b*.55+b*vec3(.18,.16,.28); vec3 vv=normalize(vViewPosition);
 float s1=smoothstep(.605,.63,l)*mix(.0,1.,bs); vec3 o=mix(g,b,s1);
 ${q.kt > 2 ? 'float s2=smoothstep(.86,.88,l)*bs; o=mix(o,mix(b,vec3(1.),.22),s2);' : ''}
 float sp=smoothstep(.0,.02,pow(saturate(dot(normal,normalize(lj+vv))),90.)-.5)*bs; o=mix(o,vec3(1.),sp*.75);
 outgoingLight=o+totalEmissiveRadiance; }
#include <opaque_fragment>`);
      s.fragmentShader = f; };
    m.terap = function (q, kt, gb) { // q: data bahan, kt: kotak batas bentuk { a, b }, gb: id gambar -> tekstur
      L0 = q; const c = warna(q.w); m.color.copy(ops.putih ? warna('#ffffff') : c); m.roughness = max(0.02, q.k); m.metalness = q.l; m.clearcoat = q.x; m.clearcoatRoughness = q.xk; m.transmission = q.tb; m.thickness = q.te; m.ior = q.io; m.iridescence = q.pl; m.iridescenceIOR = 1.35; m.iridescenceThicknessMinimum = 120; m.iridescenceThicknessMaximum = 420; m.sheen = q.bu; m.sheenRoughness = 0.42; m.sheenColor.copy(warna(q.buw)); if (q.buw === '#ffffff') m.sheenColor.lerp(c, 0.35); m.flatShading = !!q.dt; m.opacity = q.a; m.transparent = q.a < 0.999; m.depthWrite = q.a > 0.35;
      if (q.tb > 0) { m.attenuationColor = c.clone(); m.attenuationDistance = q.w === '#ffffff' ? Infinity : max(0.05, q.te * 0.9); m.color.lerp(warna('#ffffff'), q.tb * 0.75); }
      m.emissive.copy(q.n > 0 ? warna(q.nw || q.w) : warna('#000000')); m.emissiveIntensity = q.n; if (q.n > 0 && !q.nw) m.color.multiplyScalar(0.35);
      const a = new V3(...kt.a), b = new V3(...kt.b); U.uPs.value.copy(a).add(b).multiplyScalar(0.5); U.uUk.value.copy(b).sub(a).max(new V3(1e-3, 1e-3, 1e-3)); U.uRl.value.set(q.rs, q.rj ? q.rk : 0); const uk = U.uUk.value;
      q.lp.forEach((l, i) => { const g = l.j; setan(U, 'uA' + i, warna(l.a)); setan(U, 'uB' + i, warna(l.b)); setan(U, 'uC' + i, warna(l.c || '#ffffff')); setan(U, 'uO' + i, l.o == null ? 1 : l.o); setan(U, 'uE' + i, l.e || 0); let P = new T.Vector4(), Q = new T.Vector4(); if (g === 'gradasi') { P.set(-(l.gs || 0), l.tj || 0, 0, 0); const s = { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1], xy: [1, 1, 0], yz: [0, 1, 1], ybalik: [0, -1, 0] }[l.sb || 'y'] || [0, 1, 0], p = Math.abs(s[0]) * uk.x + Math.abs(s[1]) * uk.y + Math.abs(s[2]) * uk.z; Q.set(s[0] / p, s[1] / p, s[2] / p, 0); } else if (g === 'rim') P.set(l.k == null ? 1 : l.k, l.l || 2.6, 0, 0); else if (g === 'pola') P.set(l.s || 4, l.tb == null ? 0.5 : l.tb, (l.pt || 0) * rd, 0); else if (g === 'bising') { P.set(l.s || 1.6, max(0.015, 0.5 * (1 - (l.tj || 0))), l.pt || 0, l.gs || 0); Q.set(l.x || 0, l.y || 0, l.z || 0, 0); } else if (g === 'pelangi') P.set(l.s || 1.2, l.d == null ? 0.6 : l.d, l.k == null ? 0.5 : l.k, 0); else if (g === 'kilau') P.set(l.s || 34, l.k || 2.4, 0, 0); else if (g === 'kayu') P.set(l.s || 1.6, 0, 0, 0); else if (g === 'gambar') { P.set(max(0.02, l.s || 1), 0, -(l.pt || 0) * rd, 0); const t = gb && gb(l.g), im = t && t.image, ra = im ? (im.width || 1) / (im.height || 1) : 1, rb = l.tm === 'atas' ? uk.x / uk.z : l.tm === 'keliling' ? PI * (uk.x + uk.z) / 2 / uk.y : uk.x / uk.y; Q.set(max(uk.x, uk.y, uk.z), l.x || 0, l.y || 0, rb / ra); setan(U, 'uT' + i, null); U['uT' + i].value = t || D.kosong1(); } setan(U, 'uP' + i, P); setan(U, 'uQ' + i, Q); });
      const kn = kunciBahan(q) + (ops.asal ? 'A' : ''); if (ops.asal) m.defines.DIM_ASAL = ''; else delete m.defines.DIM_ASAL; if (kn !== m.userData.kn) { m.userData.kn = kn; m.needsUpdate = true; } return m; };
    return m;
  };
  let k1 = null; D.kosong1 = () => { if (!k1) { k1 = new T.DataTexture(new Uint8Array([255, 255, 255, 0]), 1, 1); k1.needsUpdate = true; } return k1; };
  // garis tepi kartun: kulit benda diperbesar ke luar dan hanya sisi belakangnya yang tampak
  D.bahanGaris = () => { const m = new T.ShaderMaterial({ side: T.BackSide, uniforms: { uW: { value: warna('#1d1a22') }, uT: { value: 0.03 } }, vertexShader: 'uniform float uT;\nvoid main(){ vec3 p=position; vec3 n=normal; mat4 mm=modelMatrix;\n#ifdef USE_INSTANCING\nmm=modelMatrix*instanceMatrix;\n#endif\nvec4 q=mm*vec4(p,1.); vec3 g=normalize(mat3(mm)*n); q.xyz+=g*uT; gl_Position=projectionMatrix*viewMatrix*q; }', fragmentShader: 'uniform vec3 uW; void main(){ gl_FragColor=vec4(uW,1.); }' }); return m; };

  // ---------- lantai penangkap bayangan ----------
  D.bahanLantai = GS => new T.ShaderMaterial({ transparent: true, depthWrite: false, lights: true, uniforms: Object.assign(T.UniformsUtils.merge([T.UniformsLib.lights, { uGl: { value: new T.Color(0, 0, 0) }, uKu: { value: 0.8 }, uTot: { value: 1 }, uJk: { value: new T.Vector4(0, 0, 4, 9) }, uCm: { value: 0 }, uCr: { value: null }, uBr: { value: 0.1 }, uVp: { value: new T.Vector2(1, 1) }, uRn: { value: new T.Vector2() } }]), GS), premultipliedAlpha: true, blending: T.CustomBlending, blendSrc: T.OneFactor, blendDst: T.OneMinusSrcAlphaFactor, blendSrcAlpha: T.OneFactor, blendDstAlpha: T.OneMinusSrcAlphaFactor,
    vertexShader: '#include <common>\n#include <shadowmap_pars_vertex>\nvarying vec3 vWp; varying vec3 vVp;\nvoid main(){ vec3 transformedNormal=normalize(normalMatrix*normal); vec4 worldPosition=modelMatrix*vec4(position,1.); vec4 mvPosition=viewMatrix*worldPosition; vWp=worldPosition.xyz; vVp=mvPosition.xyz; gl_Position=projectionMatrix*mvPosition;\n#include <shadowmap_vertex>\n}',
    fragmentShader: `#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
uniform vec3 uGl,uLw; uniform float uKu,uTot,uHl,uJb,uCm,uBr; uniform vec4 uJk; uniform vec2 uAc,uVp,uRn; uniform int uNb; uniform sampler2D uCr; varying vec3 vWp; varying vec3 vVp;
void main(){ vec3 lm=vec3(.2126,.7152,.0722); vec3 nW=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz); float gl=0.,tb=0.;
#if NUM_DIR_LIGHTS > 0
 DirectionalLight L;
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 1
 { vec3 s=vDirectionalShadowCoord[0].xyz/vDirectionalShadowCoord[0].w; s.z+=directionalLightShadows[0].shadowBias; float t=1.; if(s.x>0.&&s.x<1.&&s.y>0.&&s.y<1.&&s.z<1.){ t=0.; float ph=interleavedGradientNoise(gl_FragCoord.xy+uAc)*PI2; for(int i=0;i<uNb;i++) t+=texture(directionalShadowMap[0],vec3(s.xy+vogelDiskSample(i,uNb,ph)*uJb,s.z)); t/=float(uNb); } L=directionalLights[0]; float e=uHl>.5?dot(uLw,lm)*saturate(dot(nW,L.direction)):uTot*.5; gl+=e*(1.-t); }
 { L=directionalLights[1]; float t=getShadow(directionalShadowMap[1],directionalLightShadows[1].shadowMapSize,directionalLightShadows[1].shadowIntensity,directionalLightShadows[1].shadowBias,directionalLightShadows[1].shadowRadius,vDirectionalShadowCoord[1]); gl+=dot(L.color,lm)*saturate(dot(nW,L.direction))*(1.-t); }
#endif
#endif
 float d=length(vWp.xz-uJk.xy); float pd=1.-smoothstep(uJk.z,uJk.w,d); float a=clamp(gl/uTot,0.,1.)*uKu*pd; vec3 c=uGl*a;
 if(uCm>0.){ vec2 k=gl_FragCoord.xy/uVp; float jr=uBr*.09; vec2 o=vec2(cos(uRn.x*6.2832),sin(uRn.x*6.2832))*sqrt(uRn.y)*jr; vec4 r=vec4(0.); if(uHl>.5) r=texture2D(uCr,k+o); else { float ph=interleavedGradientNoise(gl_FragCoord.xy)*PI2; for(int i=0;i<8;i++) r+=texture2D(uCr,k+vogelDiskSample(i,8,ph)*jr); r/=8.; } float f=mix(.35,1.,pow(1.-saturate(normalize(-vVp).y*nW.y+dot(normalize(-vVp).xz,nW.xz)),2.))*uCm*pd; c=c*(1.-r.a*f)+r.rgb*f; a=a+(1.-a)*r.a*f; }
 gl_FragColor=vec4(c,a); }` });
})(window);
