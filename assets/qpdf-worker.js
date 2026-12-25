/* Alatku: menjalankan qpdf (Apache-2.0) di luar utas utama untuk mengunci dan membuka kunci PDF. */
importScripts('qpdf.js');
onmessage = async function (e) {
  var log = [], d = e.data;
  try {
    var q = await Module({ locateFile: function (f) { return new URL(f, self.location.href).href; }, noInitialRun: true, print: function (s) { log.push(s); }, printErr: function (s) { log.push(s); } });
    q.FS.writeFile('/masuk.pdf', new Uint8Array(d.buf)); var kode = 0;
    try { kode = q.callMain(d.args); } catch (x) { kode = x && x.status != null ? x.status : 2; if (x && x.status == null) log.push(String(x)); }
    var h = null; try { h = q.FS.readFile('/keluar.pdf'); } catch (x) { /* tidak ada hasil */ }
    if (h) postMessage({ id: d.id, buf: h.buffer, kode: kode, log: log.join('\n') }, [h.buffer]); else postMessage({ id: d.id, kode: kode || 2, log: log.join('\n') });
  } catch (x) { postMessage({ id: d.id, kode: 99, log: String(x && x.message || x) }); }
};
