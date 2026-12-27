/* Alatku: twibbon. Pilih bingkai, pasang foto, simpan. Bingkai buatan sendiri bisa dibagikan lewat tautan tanpa server. */
(function () {
  'use strict';
  var A = window.Alatku, TW = A.TW, UK = { '1:1': [1600, 1600], '4:5': [1600, 2000], '9:16': [1440, 2560] };
  function q(r, s) { return r.querySelector(s); }
  function jepit(v, a, b) { return a > b ? (a + b) / 2 : Math.max(a, Math.min(b, v)); }
  // letak awal foto: menutup seluruh bagian tembus, dan bagian atas foto (biasanya wajah) mendekati titik tengah lubang
  TW.letak = function (b, W, H, pw, ph) {
    var k = b.k, z = Math.max((k[2] - k[0]) * W / pw, (k[3] - k[1]) * H / ph) * 1.012, w = pw * z, h = ph * z;
    return { w: w, h: h, x: jepit(b.p[0] * W, k[2] * W - w / 2, k[0] * W + w / 2), y: jepit(b.p[1] * H + (ph > pw ? 0.09 : 0.02) * h, k[3] * H - h / 2, k[1] * H + h / 2) };
  };
  // orang bayangan untuk contoh sebelum ada foto
  function bayangan(w, h) { var c = A.canvas(w, h), x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, h), s = Math.min(w, h); g.addColorStop(0, '#dbe5f3'); g.addColorStop(1, '#b9c9e0'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = '#8fa5c4'; x.beginPath(); x.arc(w / 2, h * 0.42, s * 0.15, 0, 7); x.fill(); x.beginPath(); x.ellipse(w / 2, h * 0.42 + s * 0.42, s * 0.29, s * 0.24, 0, 0, 7); x.fill(); x.fillRect(w / 2 - s * 0.29, h * 0.42 + s * 0.42, s * 0.58, h); return c; }

  A.register('twibbon', function (root, p) {
    var by = function (k) { return document.getElementById(p + k); }, atur = {}, msg = q(root, '[data-msg]'), out = q(root, '[data-out]'), run = q(root, '[data-run]'), zm = by('zoom'), mir = by('miring'), contoh = bayangan(700, 700), adaHuruf = false;
    try { atur = JSON.parse(root.dataset.atur || '{}'); } catch (e) { /* abaikan */ }
    var S = { b: null, uk: '1:1', t: [], foto: null, logo: null, sendiri: null }, ubahan = {}, bingkai = null, bd = null, jadwal = 0, kat = atur.kat || 'tahunbaru', daftar = q(root, '[data-bingkai]'), wadah = q(root, '[data-isian]');
    var w1 = A.warna(q(root, '[data-warna=w1]'), '#14205a', nanti), w2 = A.warna(q(root, '[data-warna=w2]'), '#f3c24b', nanti);
    var L = A.lapisD(q(root, '[data-stage]'), { tanpaHapus: true, jepit: false, atas: function (c) { if (bingkai) c.drawImage(bingkai, 0, 0, L.dimensi().W, L.dimensi().H); }, onUbah: function (x, j) { if (x && j === 'gerak') sinkron(x); } });
    function sinkron(x) { zm.value = Math.round(x.w / x.w0 * 100); mir.value = Math.round((x.r || 0) * 180 / Math.PI); keluaran(); } function keluaran() { [zm, mir].forEach(function (i) { q(i.parentNode, 'output').textContent = i.value + (i === zm ? '%' : '°'); }); }
    zm.addEventListener('input', function () { var x = L.objek[0]; if (x) { var k = x.w0 * zm.value / 100 / x.w; x.w *= k; x.h *= k; L.gambar(); } keluaran(); }); mir.addEventListener('input', function () { var x = L.objek[0]; if (x) { x.r = mir.value * Math.PI / 180; L.gambar(); } keluaran(); });

    function ukuran() { return S.sendiri ? [S.sendiri.width, S.sendiri.height] : UK[S.uk]; }
    function opsi() { return { w1: w1.value, w2: w2.value, t: S.t, logo: S.logo }; }
    function gambarBingkai() { bingkai = S.sendiri || TW.buat(S.b, UK[S.uk][0], UK[S.uk][1], opsi()); }
    function nanti() { if (jadwal || !S.b) return; jadwal = requestAnimationFrame(function () { jadwal = 0; if (S.sendiri) return; gambarBingkai(); L.gambar(); }); }
    function pasang(tetap) { // tetap: foto yang sudah digeser tidak dipindah
      var u = ukuran(), f = S.foto || contoh, lama = tetap && S.foto && L.objek[0]; gambarBingkai(); bd = TW.bidang(bingkai) || { k: [0, 0, 1, 1], p: [0.5, 0.5] }; var l = TW.letak(bd, u[0], u[1], f.width, f.height), o = { j: 'gambar', im: f, x: l.x, y: l.y, w: l.w, h: l.h, w0: l.w, h0: l.h, r: 0, id: 1 }; if (lama) { o.x = lama.x; o.y = lama.y; o.w = lama.w; o.h = lama.h; o.r = lama.r; o.w0 = lama.w0; o.h0 = lama.h0; }
      L.isi({ W: u[0], H: u[1], objek: [o], latar: function (c, w, h) { c.fillStyle = '#e9edf3'; c.fillRect(0, 0, w, h); } }); if (!lama) { zm.value = 100; mir.value = 0; keluaran(); }
    }
    function isian() { wadah.replaceChildren.apply(wadah, S.b.l.map(function (n, i) { var id = p + 'teks' + i, e = A.h('input', { type: 'text', id: id, maxlength: '80', autocomplete: 'off' }); e.value = S.t[i] || ''; e.addEventListener('input', function () { S.t[i] = e.value; ubahan[n] = e.value; nanti(); }); return A.h('div', { class: 'field' }, [A.h('label', { class: 'label', for: id, text: n }), e]); })); q(root, '[data-logo]').hidden = !S.b.logo; }
    function pilih(b, teks, wn) { var ganti = S.b !== b; S.b = b; S.sendiri = null; q(root, '[data-atur-bingkai]').hidden = false; S.t = teks || b.t.map(function (v, i) { var n = b.l[i]; return n in ubahan ? ubahan[n] : v; }); w1.set(wn ? wn[0] : b.w1, true); w2.set(wn ? wn[1] : b.w2, true); isian(); tandai(); if (adaHuruf) pasang(!ganti); }
    function tandai() { A.$$('button', daftar).forEach(function (t) { t.setAttribute('aria-pressed', String(!S.sendiri && S.b && t.dataset.b === S.b.id)); }); A.$$('[data-kat] button', root).forEach(function (t) { t.setAttribute('aria-pressed', String(t.dataset.k === kat)); }); }
    // contoh kecil tiap bingkai, memakai foto pengguna kalau sudah ada
    var giliran = 0; function contohKecil() {
      var no = ++giliran, l = TW.B.filter(function (b) { return b.kat === kat; }), f = S.foto ? A.draw(S.foto, A.fit(S.foto.width, S.foto.height, 420).w, A.fit(S.foto.width, S.foto.height, 420).h) : contoh; daftar.replaceChildren.apply(daftar, l.map(function (b) { var c = A.canvas(200, 200), t = A.h('button', { type: 'button', 'data-b': b.id, 'aria-label': 'Bingkai ' + b.nama }, [c, A.h('span', { text: b.nama })]); t._c = c; t.addEventListener('click', function () { pilih(b); }); return t; })); tandai(); if (!adaHuruf) return;
      (function satu(i) { if (no !== giliran || i >= l.length) return; var k = TW.buat(l[i], 600, 600, {}), z = TW.bidang(k), t = TW.letak(z || { k: [0, 0, 1, 1], p: [0.5, 0.5] }, 200, 200, f.width, f.height), x = daftar.children[i]._c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(f, t.x - t.w / 2, t.y - t.h / 2, t.w, t.h); x.drawImage(k, 0, 0, 200, 200); requestAnimationFrame(function () { satu(i + 1); }); })(0);
    }
    q(root, '[data-kat]').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; kat = b.dataset.k; contohKecil(); if (!S.b || S.b.kat !== kat) pilih(TW.B.filter(function (z) { return z.kat === kat; })[0]); });
    A.seg(root, 'uk', function (v) { S.uk = v; if (S.sendiri) return A.toast('Ukuran mengikuti bingkai buatanmu sendiri.'); pasang(); });

    q(root, '[data-logo] input').addEventListener('change', async function (e) { var f = e.target.files[0]; e.target.value = ''; if (!f) return; try { S.logo = await A.bukaFoto(f, 4e6); q(root, '[data-lepaslogo]').hidden = false; nanti(); } catch (x) { A.msg(msg, x.message, 'crit'); } }); q(root, '[data-lepaslogo]').addEventListener('click', function () { S.logo = null; this.hidden = true; nanti(); });
    q(root, '[data-berkas] input').addEventListener('change', async function (e) { var f = e.target.files[0]; e.target.value = ''; if (!f) return; try { var k = await A.bukaFoto(f, 9e6); A.msg(msg, A.adaTransparan(k) ? '' : 'Bingkai ini tidak punya bagian tembus pandang, jadi fotomu akan tertutup. Pakai berkas PNG yang bagian tengahnya bolong.', 'warn'); S.sendiri = k; q(root, '[data-atur-bingkai]').hidden = true; tandai(); pasang(); } catch (x) { A.msg(msg, x.message, 'crit'); } });
    var st = A.satuFoto(root, function (k) { S.foto = k; q(root, '[data-geser]').hidden = false; pasang(); contohKecil(); }, { kabari: false });

    // ---------- tautan bingkai: isian disimpan di bagian belakang alamat, tidak dikirim ke mana pun ----------
    function tautan() { return location.origin + location.pathname.replace(/[^/]*$/, 'twibbon.html') + '#b=' + S.b.id + '&u=' + S.uk.replace(':', 'x') + '&w=' + w1.value.slice(1) + '-' + w2.value.slice(1) + '&t=' + S.t.map(encodeURIComponent).join(',') + '&z=1'; }
    function bacaTautan() { var m = {}; location.hash.slice(1).split('&').forEach(function (z) { var i = z.indexOf('='); if (i > 0) m[z.slice(0, i)] = z.slice(i + 1); }); var b = m.b && TW.cari(m.b); if (!b) return null; var w = (m.w || '').split('-').filter(function (z) { return /^[0-9a-f]{6}$/i.test(z); }), t = null; try { t = (m.t || '').split(',').map(function (z) { return decodeURIComponent(z).slice(0, 80); }); } catch (e) { /* abaikan */ } return { b: b, u: UK[(m.u || '').replace('x', ':')] ? m.u.replace('x', ':') : '1:1', w: w.length === 2 ? ['#' + w[0], '#' + w[1]] : null, t: t && t.length === b.l.length ? t : null }; }
    function judulBingkai() { return S.t.filter(Boolean).slice(0, 2).join(' '); }
    q(root, '[data-ubahsendiri]').addEventListener('click', function () { q(root, '[data-tw]').classList.remove('tw-tamu'); this.hidden = true; });
    q(root, '[data-salin]').addEventListener('click', function () { if (S.sendiri) return A.toast('Bingkai dari berkas PNG dibagikan dengan mengirim berkasnya.'); A.copy(tautan()); });
    q(root, '[data-wa]').addEventListener('click', function () { if (S.sendiri) return A.toast('Bingkai dari berkas PNG dibagikan dengan mengirim berkasnya.'); window.open('https://wa.me/?text=' + encodeURIComponent('Ayo pasang twibbon ' + judulBingkai() + '. Buka tautannya, pilih fotomu, lalu simpan:\n' + tautan()), '_blank', 'noopener'); });
    q(root, '[data-png]').addEventListener('click', async function () { if (S.sendiri) return A.toast('Itu berkas bingkaimu sendiri.'); var b = this; A.busy(b, true); try { var r = await A.simpanKanvas(bingkai, 'bingkai-twibbon-' + S.b.id, 'image/png'); A.save(r.blob, r.name); } catch (e) { A.msg(msg, e.message, 'crit'); } A.busy(b, false); });

    run.addEventListener('click', async function () {
      if (!S.foto) { A.msg(msg, 'Pilih fotomu dulu.', 'warn'); return; } A.busy(run, true); A.msg(msg, '');
      try { var W = bingkai.width, H = bingkai.height, z = Math.min(1, 2560 / Math.max(W, H)), c = A.canvas(W * z, H * z), x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.imageSmoothingQuality = 'high'; L.ekspor(x, z); x.drawImage(bingkai, 0, 0, c.width, c.height); var r = await A.simpanKanvas(c, A.baseName(st.file.name) + '-twibbon', 'image/jpeg', 0.94); A.hasilFoto(out, r, '', c.width, c.height); } catch (e) { A.msg(msg, e.message, 'crit'); } A.busy(run, false);
    });

    var T = bacaTautan(), awal = T ? T.b : (atur.b && TW.cari(atur.b)) || TW.B.filter(function (b) { return b.kat === kat; })[0]; if (T) { kat = T.b.kat; S.uk = T.u; A.$$('[data-seg=uk] button', root).forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.v === T.u)); }); q(root, '[data-undangan]').hidden = false; q(root, '[data-tw]').classList.add('tw-tamu'); }
    pilih(awal, T && T.t, T && T.w); contohKecil();
    Promise.all(TW.HURUF.map(A.muatHuruf)).then(function () { adaHuruf = true; pasang(); contohKecil(); root.dataset.siap = '1'; });
  });
})();
