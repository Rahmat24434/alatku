/* Alatku: tampilan pemeriksa file. Mesinnya di cek-berkas.js; filenya tidak meninggalkan perangkat. */
(function () {
  'use strict';
  var A = window.Alatku, h = A.h, B = A.BERKAS;
  var IK = { jangan: '<path d="M12 3l9 16H3z"/><path d="M12 10v4M12 17v.01"/>', tinggi: '<path d="M12 3l9 16H3z"/><path d="M12 10v4M12 17v.01"/>', hati: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16v.01"/>', aman: '<path d="M12 3l7 4v5c0 4-3 7-7 9-4-2-7-5-7-9V7z"/><path d="M9 12l2 2 4-4"/>' };
  function ukuran(n) { return A.bytes ? A.bytes(n) : Math.round(n / 1024) + ' KB'; }
  function putusan(H) {
    var ap = H.jenis === 'apk' || H.jenis === 'apks';
    return { jangan: [ap ? 'Jangan dipasang' : 'Jangan dibuka', ap ? 'File ini punya ciri aplikasi penipu. Hapus filenya, lalu blokir pengirimnya.' : 'File ini punya ciri file berbahaya. Hapus saja, lalu tanyakan ke pengirimnya lewat telepon.'], tinggi: ['Berisiko tinggi', ap ? 'Izinnya cukup untuk mencuri data. Pasang hanya kalau kamu kenal pembuatnya dan memang butuh fungsinya.' : 'Jangan dibuka kalau kamu tidak tahu persis isinya.'], hati: ['Perlu hati-hati', ap ? 'Ada hal yang patut diperhatikan sebelum memasangnya.' : 'Ada hal yang patut diperhatikan sebelum membukanya.'], aman: ['Tidak ada tanda bahaya yang terlihat', 'Ini bukan jaminan aman. Yang diperiksa hanya susunan filenya, bukan perilakunya saat dijalankan.'] }[H.putusan];
  }
  function lipat(judul, isi, buka) { return h('details', { class: 'cb-l', open: buka }, [h('summary', { text: judul }), isi]); }
  function laporan(H) {
    var p = putusan(H), b = ['Hasil pemeriksaan file: ' + p[0], '', 'Nama file: ' + H.nama, 'Ukuran: ' + ukuran(H.ukuran), 'Jenis sebenarnya: ' + H.jenisNama];
    if (H.apk) { b.push('Nama aplikasi: ' + (H.apk.nama || '-'), 'Kode aplikasi: ' + (H.apk.paket || '-'), 'Versi: ' + (H.apk.versi || '-')); if (H.ttd) b.push('Tanda tangan: ' + (H.ttd.nama.CN || H.ttd.nama.O || '-')); }
    b.push('SHA-256: ' + (H.sidik || '-'), '', 'Yang ditemukan:'); (H.tanda.length ? H.tanda : [[0, 'Tidak ada']]).forEach(function (x) { b.push('- ' + x[1]); });
    var z = H.izin.filter(function (x) { return x.b > 1; }); if (z.length) { b.push('', 'Izin yang berisiko:'); z.forEach(function (x) { b.push('- ' + x.k + ': ' + x.t); }); }
    if (H.alamat.length) { b.push('', 'Alamat di dalamnya:'); H.alamat.slice(0, 30).forEach(function (x) { b.push('- ' + x.replace(/\./g, '[.]')); }); }
    return b.join('\n') + '\n\nDiperiksa di urusanku.id/alatku/cek-file.html';
  }
  function pasang(root) {
    var out = root.querySelector('[data-keluar]'), ket = root.querySelector('[data-ket]'), drop = root.querySelector('[data-drop]'), giliran = 0;
    function gambar(H) {
      var p = putusan(H), F = [['Nama file', H.nama], ['Ukuran', ukuran(H.ukuran)], ['Jenis sebenarnya', H.jenisNama]], a = H.apk, i;
      if (a) { F.push(['Nama aplikasi', a.nama || 'Tidak tertulis'], ['Kode aplikasi', a.paket || 'Tidak terbaca'], ['Versi', a.versi || '-']); F.push(['Ditandatangani oleh', H.ttd ? [H.ttd.nama.CN, H.ttd.nama.O].filter(function (x, n, l) { return x && l.indexOf(x) === n; }).join(', ') || 'Tanpa nama' : 'Tidak ditemukan']); }
      var isi = [h('div', { class: 'cb-p ' + H.putusan }, [h('span', { html: '<svg viewBox="0 0 24 24" aria-hidden="true">' + IK[H.putusan] + '</svg>' }), h('div', {}, [h('b', { text: p[0] }), h('p', { text: p[1] })])])];
      if (H.tanda.length) isi.push(h('h2', { class: 'k-judul', text: 'Yang ditemukan' }), h('ul', { class: 'cb-t' }, H.tanda.map(function (x) { return h('li', { class: 't' + x[0] }, [h('b', { text: x[1] }), h('span', { text: x[2] })]); })));
      if (a && H.putusan === 'jangan') isi.push(lipat('Kalau aplikasinya terlanjur dipasang', h('ol', { class: 'cb-s' }, ['Nyalakan mode pesawat supaya datamu berhenti terkirim.', 'Dari HP lain, telepon bankmu dan minta rekening, kartu, dan mobile banking diblokir sementara.', 'Hapus aplikasinya di Pengaturan, menu Aplikasi. Kalau tombol hapusnya mati, cabut dulu izinnya di menu Aksesibilitas dan Admin perangkat.', 'Ganti PIN dan kata sandi dari perangkat lain, mulai dari email dan mobile banking.', 'Laporkan ke iasc.ojk.go.id atau telepon 157 kalau uangmu sudah berpindah. Makin cepat dilaporkan, makin besar peluang ditahan.'].map(function (x) { return h('li', { text: x }); })), true));
      isi.push(h('h2', { class: 'k-judul', text: 'Tentang filenya' }), h('dl', { class: 'cb-f' }, F.map(function (x) { return h('div', {}, [h('dt', { text: x[0] }), h('dd', { text: x[1] })]); })));
      if (H.izin.length) { var pen = H.izin.filter(function (x) { return x.t; }), lain = H.izin.filter(function (x) { return !x.t; }); isi.push(lipat('Izin yang diminta (' + H.izin.length + ')', h('div', {}, [h('ul', { class: 'cb-i' }, pen.map(function (x) { return h('li', { class: 'b' + x.b }, [h('span', { text: x.t }), h('code', { text: x.k })]); })), lain.length ? h('p', { class: 'hint', text: 'Izin lain: ' + lain.map(function (x) { return x.k; }).join(', ') }) : null]), H.putusan !== 'aman')); }
      if (H.alamat.length) isi.push(lipat('Alamat internet di dalamnya (' + H.alamat.length + ')', h('ul', { class: 'cb-a' }, H.alamat.map(function (x) { return h('li', { text: x }); }))));
      if (H.isi.length) isi.push(lipat('Isi arsip (' + H.isi.length + ' file)', h('ul', { class: 'cb-a' }, H.isi.slice(0, 200).map(function (x) { return h('li', { text: x.n + ', ' + ukuran(x.u) }); }).concat(H.isi.length > 200 ? [h('li', { text: 'dan ' + (H.isi.length - 200) + ' file lagi' })] : []))));
      if (H.sidik) isi.push(h('p', { class: 'cb-h' }, [h('span', { text: 'Sidik file (SHA-256)' }), h('code', { text: H.sidik })]));
      isi.push(h('div', { class: 'actions' }, [H.sidik ? h('a', { class: 'btn btn-primary', href: 'https://www.virustotal.com/gui/file/' + H.sidik, target: '_blank', rel: 'noopener noreferrer', text: 'Cocokkan di VirusTotal' }) : null, h('button', { type: 'button', class: 'btn btn-ghost', text: 'Salin laporan', onclick: function () { A.copy(laporan(H)); } })]));
      if (H.sidik) isi.push(h('p', { class: 'hint', text: 'VirusTotal menunjukkan hasil puluhan antivirus untuk file yang sama. Yang dikirim hanya sidiknya, bukan filenya. Kalau tertulis “No matches found”, berarti file itu belum pernah diperiksa orang, bukan berarti aman.' }));
      out.replaceChildren.apply(out, isi); out.hidden = false;
    }
    A.drop(drop, async function (fs) {
      var g = ++giliran, f = fs[0]; out.hidden = true; ket.hidden = false; ket.textContent = 'Membaca ' + f.name + '…';
      try { var H = await B.periksa(f, function (t) { if (g === giliran) ket.textContent = t; }); if (g !== giliran) return; ket.hidden = true; gambar(H); A.BERKAS.terakhir = H; if (innerWidth < 760) out.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      catch (e) { if (g === giliran) ket.textContent = 'File ini tidak bisa dibaca. Coba simpan ulang ke perangkat, lalu pilih lagi.'; }
    });
  }
  A.register('cek-file', pasang); A.register('cek-apk', pasang);
})();
