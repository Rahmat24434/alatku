/* Alatku: peningkat resolusi foto 4x di kartu grafis (WebGL2).
   Jaringan: SRVGGNetCompact, bobot realesr-general-x4v3 dari Real-ESRGAN (BSD-3-Clause), disimpan sebagai float16. */
(function () {
  'use strict';
  var A = window.Alatku, G = null, janji = null, LAP = 32; // 32 lapis konvolusi 64->64 di antara lapis masuk dan keluar
  var VS = '#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID==1?3.0:-1.0,gl_VertexID==2?3.0:-1.0);gl_Position=vec4(p,0.0,1.0);}';
  var AWAL = '#version 300 es\nprecision highp float;precision highp sampler2DArray;\nlayout(location=0) out vec4 o0;layout(location=1) out vec4 o1;layout(location=2) out vec4 o2;layout(location=3) out vec4 o3;\nuniform vec4 B[4];uniform vec4 P[4];uniform ivec2 M;\n#define PR(s,k) (max(s,0.0)+P[k]*min(s,0.0))\n';
  var F1 = AWAL + 'uniform highp sampler2D T;uniform mat4 W[36];void main(){ivec2 p=ivec2(gl_FragCoord.xy);vec4 a=B[0],b=B[1],c=B[2],d=B[3];int n=0;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec4 v=vec4(texelFetch(T,clamp(p+ivec2(x,y),ivec2(0),M),0).rgb,0.0);a+=W[n]*v;b+=W[n+1]*v;c+=W[n+2]*v;d+=W[n+3]*v;n+=4;}o0=PR(a,0);o1=PR(b,1);o2=PR(c,2);o3=PR(d,3);}';
  function blok(i) { return '{int n=0;for(int l=' + i * 4 + ';l<' + (i * 4 + 4) + ';l++)for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec4 v=texelFetch(T,ivec3(clamp(p+ivec2(x,y),ivec2(0),M),l),0);a+=w' + i + '[n]*v;b+=w' + i + '[n+1]*v;c+=w' + i + '[n+2]*v;d+=w' + i + '[n+3]*v;n+=4;}}'; }
  var F2 = AWAL + 'uniform sampler2DArray T;uniform float R;\n' + [0, 1, 2, 3].map(function (i) { return 'layout(std140) uniform U' + i + '{mat4 w' + i + '[144];};\n'; }).join('') + 'void main(){ivec2 p=ivec2(gl_FragCoord.xy);vec4 a=B[0],b=B[1],c=B[2],d=B[3];' + [0, 1, 2, 3].map(blok).join('') + 'if(R>0.5){o0=PR(a,0);o1=PR(b,1);o2=PR(c,2);o3=PR(d,3);}else{o0=a;o1=b;o2=c;o3=d;}}';
  var F3 = '#version 300 es\nprecision highp float;precision highp sampler2DArray;out vec4 o;uniform sampler2DArray T;uniform highp sampler2D S;uniform int H;void main(){ivec2 q=ivec2(int(gl_FragCoord.x),H-1-int(gl_FragCoord.y));ivec2 b=q/4;int s=(q.y%4)*4+q.x%4;vec3 r;for(int c=0;c<3;c++){int k=c*16+s;r[c]=texelFetch(T,ivec3(b,k/4),0)[k%4];}o=vec4(clamp(r+texelFetch(S,b,0).rgb,0.0,1.0),1.0);}';
  function setengah(u) { // float16 -> float32
    var f = new Float32Array(u.length), i32 = new Int32Array(f.buffer); for (var i = 0; i < u.length; i++) { var h = u[i], e = (h >> 10) & 31, m = h & 1023, s = (h & 32768) << 16; if (e) i32[i] = s | ((e + 112) << 23) | (m << 13); else f[i] = (s ? -1 : 1) * m * 5.9604644775390625e-8; } return f;
  }
  async function siap(lapor) {
    var kv = document.createElement('canvas'), gl = kv.getContext('webgl2', { alpha: false, antialias: false, depth: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
    if (!gl || !(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float')) || gl.getParameter(gl.MAX_DRAW_BUFFERS) < 4 || gl.getParameter(gl.MAX_UNIFORM_BLOCK_SIZE) < 9216) throw A.userError('TANPA_GPU');
    var res = await fetch(A.url('sr-x4.bin')); if (!res.ok) throw A.userError('Model penajam gagal diunduh. Periksa koneksi internet, lalu coba lagi.');
    var total = 2426592, n = 0, bg = []; if (res.body && res.body.getReader) { var rd = res.body.getReader(); for (;;) { var z = await rd.read(); if (z.done) break; bg.push(z.value); n += z.value.length; if (lapor) lapor(Math.min(1, n / total)); } } else bg.push(new Uint8Array(await res.arrayBuffer()));
    var W = setengah(new Uint16Array(await new Blob(bg).arrayBuffer())), o = 0, ambil = function (k) { var r = W.subarray(o, o + k); o += k; return r; };
    function prog(fs) { var p = gl.createProgram(); [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]].forEach(function (x) { var s = gl.createShader(x[0]); gl.shaderSource(s, x[1]); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error('shader: ' + gl.getShaderInfoLog(s)); gl.attachShader(p, s); }); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('link: ' + gl.getProgramInfoLog(p)); return p; }
    function matriks(w, oc, ic, tujuan, off, od, il) { // blok 4x4 untuk 4 keluaran (od) dan 4 masukan (il) di 9 titik
      for (var t = 0; t < 9; t++) for (var j = 0; j < 4; j++) for (var i = 0; i < 4; i++) for (var r = 0; r < 4; r++) { var a = od + j * 4 + r, b = il * 4 + i; tujuan[off + ((t * 4 + j) * 4 + i) * 4 + r] = a < oc && b < ic ? w[(a * ic + b) * 9 + t] : 0; }
    }
    var L = [], w0 = ambil(64 * 3 * 9), b0 = ambil(64), p0 = ambil(64), pertama = []; for (var d = 0; d < 4; d++) { var m = new Float32Array(36 * 16); matriks(w0, 64, 3, m, 0, d * 16, 0); pertama.push({ w: m, b: b0.slice(d * 16, d * 16 + 16), p: p0.slice(d * 16, d * 16 + 16) }); }
    var ubo = gl.createBuffer(), besar = new Float32Array((LAP * 4 + 3) * 4 * 2304), pos = 0;
    for (var k = 0; k <= LAP; k++) { var akhir = k === LAP, oc = akhir ? 48 : 64, w = ambil(oc * 64 * 9), b = ambil(oc), pr = akhir ? null : ambil(64), g = []; for (d = 0; d < oc / 16; d++) { g.push({ off: pos * 4, b: b.slice(d * 16, d * 16 + 16), p: pr && pr.slice(d * 16, d * 16 + 16) }); for (var u = 0; u < 4; u++) for (var il = 0; il < 4; il++) matriks(w, oc, 64, besar, pos + u * 2304 + il * 576, d * 16, u * 4 + il); pos += 4 * 2304; } L.push(g); }
    gl.bindBuffer(gl.UNIFORM_BUFFER, ubo); gl.bufferData(gl.UNIFORM_BUFFER, besar, gl.STATIC_DRAW);
    var P1 = prog(F1), P2 = prog(F2), P3 = prog(F3); for (u = 0; u < 4; u++) gl.uniformBlockBinding(P2, gl.getUniformBlockIndex(P2, 'U' + u), u); gl.bindVertexArray(gl.createVertexArray());
    var lok = function (p, ns) { var r = {}; ns.forEach(function (x) { r[x] = gl.getUniformLocation(p, x); }); return r; };
    var S = { gl: gl, kv: kv, P1: P1, P2: P2, P3: P3, l1: lok(P1, ['T', 'W', 'B', 'P', 'M']), l2: lok(P2, ['T', 'B', 'P', 'M', 'R']), l3: lok(P3, ['T', 'S', 'H']), pertama: pertama, L: L, ubo: ubo, w: 0, h: 0 };
    kv.addEventListener('webglcontextlost', function () { G = null; janji = null; });
    G = S; return S;
  }
  function ukuran(S, w, h) {
    var gl = S.gl; if (S.w === w && S.h === h) return; (S.tx || []).concat(S.src ? [S.src] : []).forEach(function (t) { gl.deleteTexture(t); }); (S.fb || []).forEach(function (f) { f.forEach(function (x) { gl.deleteFramebuffer(x); }); });
    S.w = w; S.h = h; S.tx = []; S.fb = [];
    for (var i = 0; i < 2; i++) { var t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D_ARRAY, t); gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 1, gl.RGBA16F, w, h, 16); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, gl.NEAREST); S.tx.push(t); var fs = []; for (var d = 0; d < 4; d++) { var f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); for (var a = 0; a < 4; a++) gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + a, t, 0, d * 4 + a); gl.drawBuffers([0, 1, 2, 3].map(function (a) { return gl.COLOR_ATTACHMENT0 + a; })); fs.push(f); } if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw A.userError('TANPA_GPU'); S.fb.push(fs); }
    S.src = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, S.src); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); S.kv.width = w * 4; S.kv.height = h * 4;
  }
  function tunggu(gl) { var f = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush(); return new Promise(function (res, rej) { (function cek() { if (gl.isContextLost()) { rej(A.userError('Kartu grafis berhenti merespons. Coba foto yang lebih kecil.')); return; } var s = gl.clientWaitSync(f, 0, 0); if (s === gl.TIMEOUT_EXPIRED) setTimeout(cek, 4); else { gl.deleteSync(f); res(); } })(); }); }
  // satu petak: ImageData w x h -> kanvas WebGL 4w x 4h (hanya sah sampai petak berikutnya)
  async function petak(S, im) {
    var gl = S.gl, w = im.width, h = im.height; ukuran(S, w, h); gl.disable(gl.BLEND); gl.viewport(0, 0, w, h);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, S.src); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, im);
    gl.useProgram(S.P1); gl.uniform1i(S.l1.T, 1); gl.uniform2i(S.l1.M, w - 1, h - 1); S.pertama.forEach(function (g, d) { gl.bindFramebuffer(gl.FRAMEBUFFER, S.fb[0][d]); gl.uniformMatrix4fv(S.l1.W, false, g.w); gl.uniform4fv(S.l1.B, g.b); gl.uniform4fv(S.l1.P, g.p); gl.drawArrays(gl.TRIANGLES, 0, 3); });
    gl.useProgram(S.P2); gl.uniform1i(S.l2.T, 0); gl.uniform2i(S.l2.M, w - 1, h - 1); gl.activeTexture(gl.TEXTURE0); var kini = 0;
    for (var k = 0; k < S.L.length; k++) { gl.bindTexture(gl.TEXTURE_2D_ARRAY, S.tx[kini]); gl.uniform1f(S.l2.R, k < LAP ? 1 : 0); for (var d = 0; d < S.L[k].length; d++) { var g = S.L[k][d]; gl.bindFramebuffer(gl.FRAMEBUFFER, S.fb[1 - kini][d]); for (var u = 0; u < 4; u++) gl.bindBufferRange(gl.UNIFORM_BUFFER, u, S.ubo, g.off + u * 9216, 9216); gl.uniform4fv(S.l2.B, g.b); if (g.p) gl.uniform4fv(S.l2.P, g.p); gl.drawArrays(gl.TRIANGLES, 0, 3); } kini = 1 - kini; if (k % 8 === 7) await tunggu(gl); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, w * 4, h * 4); gl.useProgram(S.P3); gl.bindTexture(gl.TEXTURE_2D_ARRAY, S.tx[kini]); gl.uniform1i(S.l3.T, 0); gl.uniform1i(S.l3.S, 1); gl.uniform1i(S.l3.H, h * 4); gl.drawArrays(gl.TRIANGLES, 0, 3); await tunggu(gl); return S.kv;
  }
  // kanvas -> kanvas 4x. lapor(bagian 0..1, tahap)
  A.superRes = async function (k, lapor, batal) {
    if (!janji) { janji = siap(function (f) { if (lapor) lapor(f, 'unduh'); }); janji.catch(function () { janji = null; }); }
    var S = await janji, W = k.width, H = k.height, PAD = 14, T = 160, out = A.canvas(W * 4, H * 4), ox = out.getContext('2d'), sx = k.getContext('2d', { willReadFrequently: true }), nx = Math.ceil(W / T), ny = Math.ceil(H / T), n = 0, t = T + PAD * 2, c = A.canvas(t, t), cx = c.getContext('2d', { willReadFrequently: true });
    for (var y = 0; y < ny; y++) for (var x = 0; x < nx; x++) {
      if (batal && batal()) throw A.userError('Dibatalkan.'); var x0 = x * T, y0 = y * T, w = Math.min(T, W - x0), h = Math.min(T, H - y0);
      // tepi gambar diperpanjang dengan piksel terluar supaya tidak ada bingkai gelap
      cx.clearRect(0, 0, t, t); cx.imageSmoothingEnabled = false; var a = x0 - PAD, b = y0 - PAD, sx0 = Math.max(0, a), sy0 = Math.max(0, b), sx1 = Math.min(W, a + t), sy1 = Math.min(H, b + t); cx.drawImage(k, sx0, sy0, sx1 - sx0, sy1 - sy0, sx0 - a, sy0 - b, sx1 - sx0, sy1 - sy0);
      var ki = sx0 - a, at = sy0 - b, ka = sx1 - a, ba = sy1 - b; if (ki) cx.drawImage(c, ki, 0, 1, t, 0, 0, ki, t); if (ka < t) cx.drawImage(c, ka - 1, 0, 1, t, ka, 0, t - ka, t); if (at) cx.drawImage(c, 0, at, t, 1, 0, 0, t, at); if (ba < t) cx.drawImage(c, 0, ba - 1, t, 1, 0, ba, t, t - ba);
      var g = await petak(S, cx.getImageData(0, 0, t, t)); ox.drawImage(g, PAD * 4, PAD * 4, w * 4, h * 4, x0 * 4, y0 * 4, w * 4, h * 4); n++; if (lapor) lapor(n / (nx * ny), 'proses');
    }
    return out;
  };
  A._srPetak = async function (im) { var S = await (janji || (janji = siap())); return petak(S, im); };
})();
