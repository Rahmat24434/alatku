/* Alatku: halaman Editor Video. Memilih bahan, lalu membuka studio satu layar penuh. */
(function () {
  'use strict';
  var A = window.Alatku;
  A.SKRIP_VIDEO = ['media.js', 'lapis.js', 'suara.js', 'bunyi.js', 'musik.js', 'mesin-video.js']; A.SKRIP_STUDIO = A.SKRIP_VIDEO.concat(['ucapan.js', 'foto.js', 'ikon-studio.js', 'studio-ui.js', 'studio.js']);
  var RASIO = { '9:16': [1080, 1920], '1:1': [1080, 1080], '4:5': [1080, 1350], '16:9': [1920, 1080] };
  function terakhir() { return new Promise(function (s) { try { var r = indexedDB.open('alatku-studio', 1); r.onupgradeneeded = function () { r.result.createObjectStore('proyek'); r.result.createObjectStore('media'); }; r.onerror = function () { s(null); }; r.onsuccess = function () { try { var q = r.result.transaction('proyek').objectStore('proyek').get('terakhir'); q.onsuccess = function () { s(q.result || null); r.result.close(); }; q.onerror = function () { s(null); }; } catch (e) { s(null); } }; } catch (e) { s(null); } }); }

  A.register('edit-video', function (root) {
    var msg = A.$('[data-msg]', root), prog = A.progress(A.$('[data-progress]', root)), ras = A.seg(root, 'rasio'), lj = A.$('[data-lanjut]', root), atur = {}, sibuk = false; try { atur = JSON.parse(root.dataset.atur || '{}'); } catch (e) { /* bawaan */ } if (atur.rasio) ras.set(atur.rasio);
    function awal() { var r = RASIO[ras.value]; return r ? { w: r[0], h: r[1] } : {}; }
    async function buka(op) { if (sibuk) return; sibuk = true; A.msg(msg, ''); prog.set(0.4, 'Membuka editor…'); try { if (!window.VideoDecoder || !window.VideoEncoder) throw A.userError('Browser ini belum bisa mengolah video. Pakai Chrome atau Edge terbaru, atau Safari di iOS 26 ke atas.'); await A.skrip(A.SKRIP_STUDIO); await A.studio.buka(Object.assign({ rasio: ras.value !== 'oto', panel: atur.panel, tab: atur.tab, tutup: periksa }, op)); } catch (e) { A.msg(msg, e.user ? e.message : 'Editor tidak bisa dibuka: ' + e.message, 'crit'); if (!e.user && window.console) console.error(e); } prog.hide(); sibuk = false; }
    A.drop(A.$('[data-drop]', root), function (fs) { buka({ berkas: fs, awal: awal() }); }); A.$('[data-kosong]', root).addEventListener('click', function () { buka({ awal: awal(), panel: atur.panel || 'media' }); });
    lj.addEventListener('click', async function () { if (sibuk) return; prog.set(0.2, 'Membuka proyek…'); try { await A.skrip(A.SKRIP_STUDIO); var d = await A.video.proyekTerakhir(); if (!d) { lj.hidden = true; prog.hide(); return; } var x = await A.video.pulihkan(d, function (i, n) { prog.set(i / n, 'Membuka bahan ' + i + ' dari ' + n); }); prog.hide(); if (x.hilang) A.toast(x.hilang + ' bahan tidak ditemukan lagi'); await buka({ P: x.P, media: x.media, rasio: true, panel: null }); } catch (e) { prog.hide(); A.msg(msg, 'Proyek lama tidak bisa dibuka: ' + e.message, 'crit'); } });
    function periksa() { terakhir().then(function (d) { lj.hidden = !d; if (!d) return; var im = A.$('img', lj); if (d.g) im.src = d.g; else im.hidden = true; var u = (Date.now() - d.t) / 60000; A.$('small', lj).textContent = 'Panjang ' + Math.floor(d.d / 60) + ':' + ('0' + Math.floor(d.d % 60)).slice(-2) + ', ' + (u < 2 ? 'baru saja' : u < 60 ? Math.round(u) + ' menit lalu' : u < 1440 ? Math.round(u / 60) + ' jam lalu' : Math.round(u / 1440) + ' hari lalu'); }); } periksa();
    var id = window.requestIdleCallback || function (f) { setTimeout(f, 1200); }; id(function () { A.skrip(A.SKRIP_STUDIO).catch(function () {}); });
  });
})();
