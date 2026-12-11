/* Alatku — worker 7-Zip (7z-wasm, berbasis 7-Zip 24.09).
 * Berjalan di Web Worker agar halaman tetap responsif saat mengompres/mengekstrak.
 * Kode unRAR di dalam 7zz.wasm tidak boleh dipakai untuk membuat pengarsip yang kompatibel dengan RAR (WinRAR). */
'use strict';
importScripts('7zz.umd.js');

var wasmBin = null;
var LEVEL = { cepat: ['-mx=1'], normal: ['-mx=5', '-md=4m'], maks: ['-mx=9', '-md=16m'] };
var NO_PASS = 'ALATKU-TANPA-SANDI';

function load(log) {
  var bin = wasmBin
    ? Promise.resolve(wasmBin)
    : fetch('7zz.wasm').then(function (r) {
        if (!r.ok) throw new Error('Gagal memuat mesin 7-Zip.');
        return r.arrayBuffer();
      }).then(function (b) { wasmBin = b; return b; });
  return bin.then(function (b) {
    return self.SevenZip({ wasmBinary: b, print: log, printErr: log, stdin: function () { return null; } });
  });
}

// Nama aman untuk sistem berkas virtual (tanpa garis miring / karakter kontrol).
function safe(n) {
  n = String(n || 'file').replace(/[\/\\\u0000-\u001f]+/g, '_').replace(/^\.+$/, '_');
  return n.slice(0, 200) || 'file';
}

function collect(sz, dir) {
  var files = [];
  (function walk(d, rel) {
    sz.FS.readdir(d).forEach(function (n) {
      if (n === '.' || n === '..') return;
      var full = d + '/' + n, st = sz.FS.stat(full);
      if (sz.FS.isDir(st.mode)) walk(full, rel + n + '/');
      else {
        var b = sz.FS.readFile(full);
        files.push({ path: rel + n, data: b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) });
      }
    });
  })(dir, '');
  return files;
}

function create(d, log) {
  return load(log).then(function (sz) {
    sz.FS.mkdir('/in');
    var names = [], used = {};
    d.files.forEach(function (f) {
      var n = safe(f.name), base = n, i = 2;
      while (used[n.toLowerCase()]) { var dot = base.lastIndexOf('.'); n = dot > 0 ? base.slice(0, dot) + '-' + i++ + base.slice(dot) : base + '-' + i++; }
      used[n.toLowerCase()] = 1;
      sz.FS.writeFile('/in/' + n, new Uint8Array(f.data));
      names.push(n);
    });
    sz.FS.chdir('/in');
    var args = ['a', '-t7z', '/hasil.7z', '-y', '-bd'].concat(LEVEL[d.level] || LEVEL.normal);
    if (d.password) { args.push('-p' + d.password); if (d.hide) args.push('-mhe=on'); }
    args.push('--');
    var ret = sz.callMain(args.concat(names));
    if (ret !== 0) throw new Error('7-Zip gagal membuat arsip (kode ' + ret + ').');
    var out = sz.FS.readFile('/hasil.7z');
    return { data: out.buffer.slice(out.byteOffset, out.byteOffset + out.byteLength) };
  });
}

function extract(d, log, lines) {
  return load(log).then(function (sz) {
    var name = '/' + safe(d.name || 'arsip');
    sz.FS.writeFile(name, new Uint8Array(d.data));
    var ret = sz.callMain(['x', '-y', '-bd', '-o/hasil', '-p' + (d.password || NO_PASS), '--', name]);
    var text = lines.join('\n');
    if (ret !== 0) {
      if (/Is not archive/i.test(text)) return { notArchive: true };
      if (/Wrong password|encrypted|Can't open as archive|Can not open encrypted/i.test(text)) return { needPassword: true, wrong: !!d.password };
    }
    var files = [];
    try { files = collect(sz, '/hasil'); } catch (e) { files = []; }
    // .tar.gz / .tgz: buka juga TAR di dalamnya
    if (files.length === 1 && /\.tar$/i.test(files[0].path)) {
      sz.FS.writeFile('/dalam.tar', new Uint8Array(files[0].data));
      if (sz.callMain(['x', '-y', '-bd', '-o/hasil2', '--', '/dalam.tar']) === 0) {
        try { files = collect(sz, '/hasil2'); } catch (e) { /* biarkan tar */ }
      }
    }
    return { files: files, partial: ret !== 0 };
  });
}

self.onmessage = function (e) {
  var d = e.data, lines = [];
  function log(s) { if (lines.length < 400) lines.push(String(s)); }
  var job = d.cmd === 'create' ? create(d, log) : extract(d, log, lines);
  job.then(function (r) {
    var transfer = [];
    if (r.data) transfer.push(r.data);
    (r.files || []).forEach(function (f) { transfer.push(f.data); });
    r.id = d.id;
    r.ok = true;
    self.postMessage(r, transfer);
  }).catch(function (err) {
    self.postMessage({ id: d.id, ok: false, error: (err && err.message) || String(err), log: lines.slice(-8) });
  });
};
