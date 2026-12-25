/* Alatku: membuka foto HEIC/HEIF (iPhone) di luar utas utama. libheif 1.23, lisensi LGPL-3.0. */
importScripts('libheif.js');
var mesin = null;
function siap() {
  if (!mesin) mesin = new Promise(function (res, rej) {
    var m = libheif({ locateFile: function (f) { return new URL(f, self.location.href).href; }, onRuntimeInitialized: function () { setTimeout(function () { res(m); }, 0); }, onAbort: rej });
  });
  return mesin;
}
onmessage = async function (e) {
  try {
    var m = await siap(), d = new m.HeifDecoder(), g = d.decode(new Uint8Array(e.data.buf));
    if (!g || !g.length) throw new Error('kosong');
    var im = g[0], w = im.get_width(), h = im.get_height(), px = new Uint8ClampedArray(w * h * 4);
    await new Promise(function (res, rej) { im.display({ data: px, width: w, height: h }, function (r) { r ? res() : rej(new Error('gagal')); }); });
    g.forEach(function (x) { try { x.free(); } catch (y) { /* abaikan */ } });
    postMessage({ id: e.data.id, w: w, h: h, px: px.buffer }, [px.buffer]);
  } catch (x) { postMessage({ id: e.data.id, galat: String(x && x.message || x) }); }
};
