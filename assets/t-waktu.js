/* Alatku — waktu: stopwatch, timer, jam, alarm, pomodoro, metronom, hitung mundur, zona waktu, tanggal hari ini. */
(function () {
  'use strict';
  var A = window.Alatku, h = A.h, ctx = null;
  function dua(n) { return ('0' + n).slice(-2); }
  function simpan(k, v) { try { localStorage.setItem('alatku-' + k, JSON.stringify(v)); } catch (e) { /* abaikan */ } }
  function ambil(k, d) { try { var v = JSON.parse(localStorage.getItem('alatku-' + k)); return v == null ? d : v; } catch (e) { return d; } }
  function audio() { try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); } catch (e) { ctx = null; } return ctx; }
  function nada(f, t, d, v) { if (!audio()) return; var o = ctx.createOscillator(), g = ctx.createGain(), a = ctx.currentTime + t; o.frequency.value = f; g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(v || 0.25, a + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, a + d); o.connect(g); g.connect(ctx.destination); o.start(a); o.stop(a + d); }
  var dering = 0;
  function bunyikan() { diamkan(); function sekali() { [0, 0.18, 0.36].forEach(function (t) { nada(988, t, 0.16); }); if (navigator.vibrate) navigator.vibrate([250, 120, 250]); } sekali(); dering = setInterval(sekali, 1100); setTimeout(diamkan, 60000); }
  function diamkan() { clearInterval(dering); dering = 0; }
  var kunci = null; // layar tetap menyala selama penghitung berjalan
  function jaga(on) { if (on && navigator.wakeLock) navigator.wakeLock.request('screen').then(function (k) { kunci = k; }).catch(function () { /* tidak wajib */ }); if (!on && kunci) { kunci.release().catch(function () {}); kunci = null; } }
  function penuh(el) { if (document.fullscreenElement) document.exitFullscreen(); else if (el.requestFullscreen) el.requestFullscreen().catch(function () { A.toast('Layar penuh tidak didukung di browser ini.'); }); else A.toast('Layar penuh tidak didukung di browser ini.'); }
  function kabari(j, t) { try { if (window.Notification && Notification.permission === 'granted') new Notification(j, { body: t, icon: 'assets/icon-192.png' }); } catch (e) { /* HP Android memakai cara lain */ } }
  function klik(root, peta) { root.addEventListener('click', function (e) { Object.keys(peta).forEach(function (k) { var b = e.target.closest('[data-' + k + ']'); if (b) peta[k](b); }); }); }
  function jmd(ms, ds) { var d = Math.floor(ms / 1000), j = Math.floor(d / 3600), t = (j ? dua(j) + ':' : '') + dua(Math.floor(d % 3600 / 60)) + ':' + dua(d % 60); return ds ? t + ',' + dua(Math.floor(ms % 1000 / 10)) : t; }

  A.register('stopwatch', function (root) {
    var jam = root.querySelector('[data-jam]'), daftar = root.querySelector('[data-putaran]'), tb = root.querySelector('[data-mulai]'), S = ambil('stopwatch', { a: 0, m: 0, p: [] });
    function total() { return S.a + (S.m ? Date.now() - S.m : 0); }
    function tulis() { jam.textContent = jmd(total(), true); }
    function lap() { daftar.textContent = ''; S.p.forEach(function (x, i) { daftar.insertBefore(h('li', null, [h('span', { text: 'Putaran ' + (i + 1) }), h('b', { text: '+' + jmd(x - (S.p[i - 1] || 0), true) }), h('span', { text: jmd(x, true) })]), daftar.firstChild); }); }
    function status() { tb.textContent = S.m ? 'Berhenti' : S.a ? 'Lanjutkan' : 'Mulai'; jaga(!!S.m); simpan('stopwatch', S); }
    (function putar() { if (S.m) tulis(); requestAnimationFrame(putar); })();
    klik(root, { mulai: function () { if (S.m) { S.a = total(); S.m = 0; tulis(); } else S.m = Date.now(); status(); }, lap: function () { if (total()) { S.p.push(total()); lap(); status(); } }, nol: function () { S = { a: 0, m: 0, p: [] }; tulis(); lap(); status(); }, penuh: function () { penuh(root.querySelector('[data-panggung]')); }, salin: function () { A.copy('Total ' + jmd(total(), true) + S.p.map(function (x, i) { return '\nPutaran ' + (i + 1) + ': ' + jmd(x - (S.p[i - 1] || 0), true) + ' (' + jmd(x, true) + ')'; }).join('')); } });
    document.addEventListener('keydown', function (e) { if (e.code === 'Space' && !/INPUT|TEXTAREA|BUTTON|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); tb.click(); } });
    tulis(); lap(); status();
  });

  A.register('timer', function (root) {
    var jam = root.querySelector('[data-jam]'), tb = root.querySelector('[data-mulai]'), I = ['j', 'm', 'd'].map(function (k) { return root.querySelector('[data-' + k + ']'); }), sisa = 0, akhir = 0, awal = 0, judul = document.title, batang = root.querySelector('[data-batang]');
    function isi() { return ((+I[0].value || 0) * 3600 + (+I[1].value || 0) * 60 + (+I[2].value || 0)) * 1000; }
    function tulis() { var s = akhir ? Math.max(0, akhir - Date.now()) : sisa || isi(); jam.textContent = jmd(Math.ceil(s / 1000) * 1000); batang.style.width = (awal ? s / awal * 100 : 100) + '%'; if (akhir) document.title = jam.textContent + ' | Timer'; if (akhir && s <= 0) habis(); }
    function habis() { akhir = 0; sisa = 0; awal = 0; bunyikan(); kabari('Waktu habis', 'Timer selesai.'); jam.classList.add('habis'); tb.textContent = 'Matikan bunyi'; document.title = 'Waktu habis | Timer'; jaga(false); }
    function mulai() {
      if (dering || jam.classList.contains('habis')) { diamkan(); jam.classList.remove('habis'); tb.textContent = 'Mulai'; document.title = judul; tulis(); return; }
      audio(); if (akhir) { sisa = akhir - Date.now(); akhir = 0; tb.textContent = 'Lanjutkan'; jaga(false); return; }
      var s = sisa || isi(); if (!s) { A.toast('Isi waktunya dulu.'); return; } if (!awal) awal = s; akhir = Date.now() + s; sisa = 0; tb.textContent = 'Jeda'; jaga(true); tulis();
      if (window.Notification && Notification.permission === 'default' && s > 60000) Notification.requestPermission().catch(function () {});
    }
    klik(root, { mulai: mulai, nol: function () { diamkan(); akhir = sisa = awal = 0; jam.classList.remove('habis'); tb.textContent = 'Mulai'; document.title = judul; jaga(false); tulis(); }, penuh: function () { penuh(root.querySelector('[data-panggung]')); }, atur: function (b) { diamkan(); jam.classList.remove('habis'); var d = +b.dataset.atur; akhir = sisa = awal = 0; I[0].value = Math.floor(d / 3600); I[1].value = Math.floor(d % 3600 / 60); I[2].value = d % 60; tb.textContent = 'Mulai'; mulai(); } });
    I.forEach(function (n) { n.addEventListener('input', function () { if (!akhir) { sisa = 0; awal = 0; tulis(); } }); }); var q = +new URLSearchParams(location.search).get('menit'); if (q > 0 && q < 1440) { I[0].value = Math.floor(q / 60); I[1].value = Math.floor(q % 60); I[2].value = 0; }
    setInterval(function () { if (akhir) tulis(); }, 200); tulis();
  });

  var KOTA = [['Jakarta (WIB)', 'Asia/Jakarta'], ['Makassar (WITA)', 'Asia/Makassar'], ['Jayapura (WIT)', 'Asia/Jayapura'], ['Makkah', 'Asia/Riyadh'], ['Kuala Lumpur', 'Asia/Kuala_Lumpur'], ['Singapura', 'Asia/Singapore'], ['Bangkok', 'Asia/Bangkok'], ['Hong Kong', 'Asia/Hong_Kong'], ['Taipei', 'Asia/Taipei'], ['Tokyo', 'Asia/Tokyo'], ['Seoul', 'Asia/Seoul'], ['Beijing', 'Asia/Shanghai'], ['New Delhi', 'Asia/Kolkata'], ['Dubai', 'Asia/Dubai'], ['Istanbul', 'Europe/Istanbul'], ['Kairo', 'Africa/Cairo'], ['Moskow', 'Europe/Moscow'], ['Amsterdam', 'Europe/Amsterdam'], ['Berlin', 'Europe/Berlin'], ['Paris', 'Europe/Paris'], ['London', 'Europe/London'], ['New York', 'America/New_York'], ['Chicago', 'America/Chicago'], ['Los Angeles', 'America/Los_Angeles'], ['Sao Paulo', 'America/Sao_Paulo'], ['Sydney', 'Australia/Sydney'], ['Perth', 'Australia/Perth'], ['Auckland', 'Pacific/Auckland'], ['UTC (GMT)', 'UTC']];
  A.KOTA = KOTA;
  function selisih(z, d) { d = d || new Date(); var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: z, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' }).formatToParts(d).forEach(function (x) { p[x.type] = +x.value; }); return Math.round((Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(d / 1000) * 1000) / 60000); }
  A.selisihZona = selisih;
  function jam24(z, d, detik) { return new Intl.DateTimeFormat('id-ID', { timeZone: z, hourCycle: 'h23', hour: '2-digit', minute: '2-digit', second: detik ? '2-digit' : undefined }).format(d).replace(/\./g, ':'); }
  function zonaku() { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Jakarta'; } catch (e) { return 'Asia/Jakarta'; } }
  A.register('jam-online', function (root) {
    var jam = root.querySelector('[data-jam]'), tgl = root.querySelector('[data-tgl]'), dunia = root.querySelector('[data-dunia]'), indo = A.$$('[data-zona]', root), beda = 0, ket = root.querySelector('[data-ket]');
    KOTA.slice(3, 28).forEach(function (k) { dunia.appendChild(h('div', { class: 'tile' }, [h('span', { class: 'k', text: k[0] }), h('span', { class: 'v', 'data-z': k[1] }), h('small', { 'data-s': k[1] })])); });
    function tulis() {
      var d = new Date(Date.now() + beda); jam.textContent = jam24(zonaku(), d, true); tgl.textContent = d.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
      indo.forEach(function (n) { n.textContent = jam24(n.dataset.zona, d, true); });
      if (!tulis.l || d.getSeconds() === 0) { tulis.l = 1; var sini = selisih(zonaku(), d); A.$$('[data-z]', dunia).forEach(function (n) { n.textContent = jam24(n.dataset.z, d); }); A.$$('[data-s]', dunia).forEach(function (n) { var s = (selisih(n.dataset.s, d) - sini) / 60; n.textContent = s === 0 ? 'sama dengan jammu' : A.num(Math.abs(s), 1) + ' jam ' + (s > 0 ? 'lebih cepat' : 'lebih lambat'); }); }
      setTimeout(tulis, 1000 - (Date.now() + beda) % 1000 + 5);
    }
    // dicocokkan dengan jam server situs (ketelitian sekitar satu detik)
    var t0 = Date.now(); fetch('sitemap.xml?jam=' + t0, { method: 'HEAD', cache: 'no-store' }).then(function (r) { var s = Date.parse(r.headers.get('date')); if (!s) return; var b = s + 500 - (t0 + Date.now()) / 2; if (Math.abs(b) > 1500) { beda = b; ket.textContent = 'Jam perangkatmu ' + (b > 0 ? 'terlambat' : 'terlalu cepat') + ' sekitar ' + A.num(Math.abs(b) / 1000) + ' detik. Yang tampil di sini sudah dibetulkan.'; } else ket.textContent = 'Jam perangkatmu sudah tepat.'; }).catch(function () { /* tanpa internet: pakai jam perangkat */ });
    klik(root, { penuh: function () { penuh(root.querySelector('[data-panggung]')); } }); tulis();
  });
  A.register('konversi-zona-waktu', function (root) {
    var tgl = root.querySelector('[data-tgl]'), jam = root.querySelector('[data-pukul]'), dari = root.querySelector('[data-dari]'), out = root.querySelector('[data-hasil]'), z = zonaku(), n = new Date();
    KOTA.forEach(function (k) { dari.appendChild(h('option', { value: k[1], text: k[0] })); }); if (KOTA.some(function (k) { return k[1] === z; })) dari.value = z; if (!jam.value) jam.value = dua(n.getHours()) + ':00'; tgl.value = n.getFullYear() + '-' + dua(n.getMonth() + 1) + '-' + dua(n.getDate());
    function tulis() {
      var a = tgl.value.split('-').map(Number), b = jam.value.split(':').map(Number); if (a.length < 3 || b.length < 2 || isNaN(b[0])) return; var u = Date.UTC(a[0], a[1] - 1, a[2], b[0], b[1]), t = new Date(u - selisih(dari.value, new Date(u)) * 60000); t = new Date(u - selisih(dari.value, t) * 60000); out.textContent = '';
      KOTA.forEach(function (k) { var j = +jam24(k[1], t).slice(0, 2); out.appendChild(h('tr', { class: k[1] === dari.value ? 'aktif' : '' }, [h('td', { text: k[0] }), h('td', null, [h('b', { text: jam24(k[1], t) })]), h('td', { text: new Intl.DateTimeFormat('id-ID', { timeZone: k[1], weekday: 'short', day: 'numeric', month: 'short' }).format(t) }), h('td', { text: j >= 8 && j < 17 ? 'jam kerja' : j >= 6 && j < 22 ? 'masih bangun' : 'jam tidur' })])); });
    }
    [tgl, jam, dari].forEach(function (x) { x.addEventListener('input', tulis); }); tulis();
  });

  A.register('alarm-online', function (root) {
    var daftar = root.querySelector('[data-daftar]'), jam = root.querySelector('[data-pukul]'), nama = root.querySelector('[data-nama]'), kini = root.querySelector('[data-jam]'), kotak = root.querySelector('[data-bunyi]'), S = ambil('alarm', []);
    if (!jam.value) { var n = new Date(Date.now() + 1800000); jam.value = dua(n.getHours()) + ':' + dua(n.getMinutes()); }
    function gambar() { daftar.textContent = ''; S.sort(function (a, b) { return a.j < b.j ? -1 : 1; }).forEach(function (a) { var c = h('input', { type: 'checkbox', checked: a.on || null, 'aria-label': 'Aktifkan alarm ' + a.j }); c.addEventListener('change', function () { a.on = c.checked; a.l = ''; simpan('alarm', S); gambar(); }); daftar.appendChild(h('li', { class: 'fl-item' }, [c, h('div', { class: 'fl-main' }, [h('span', { class: 'fl-name', text: a.j }), h('span', { class: 'fl-meta', text: (a.n || 'Alarm') + (a.on ? '' : ', mati') })]), A.iconBtn('x', 'Hapus alarm ' + a.j, false, function () { S.splice(S.indexOf(a), 1); simpan('alarm', S); gambar(); })])); }); jaga(S.some(function (a) { return a.on; })); }
    klik(root, { tambah: function () { if (!jam.value) return; audio(); nada(660, 0, 0.12); S.push({ j: jam.value, n: nama.value.trim(), on: true, l: '' }); nama.value = ''; simpan('alarm', S); gambar(); if (window.Notification && Notification.permission === 'default') Notification.requestPermission().catch(function () {}); }, uji: function () { bunyikan(); kotak.hidden = false; kotak.querySelector('strong').textContent = 'Uji bunyi alarm'; }, henti: function () { diamkan(); kotak.hidden = true; }, tunda: function () { diamkan(); kotak.hidden = true; var n = new Date(Date.now() + 300000); S.push({ j: dua(n.getHours()) + ':' + dua(n.getMinutes()), n: 'Tunda 5 menit', on: true, l: '', s: 1 }); simpan('alarm', S); gambar(); } });
    setInterval(function () { var d = new Date(), j = dua(d.getHours()) + ':' + dua(d.getMinutes()), t = d.toDateString(); kini.textContent = j + ':' + dua(d.getSeconds()); S.slice().forEach(function (a) { if (a.on && a.j === j && a.l !== t) { a.l = t; if (a.s) S.splice(S.indexOf(a), 1); simpan('alarm', S); bunyikan(); kabari('Alarm ' + a.j, a.n || ''); kotak.hidden = false; kotak.querySelector('strong').textContent = a.j + (a.n ? ' ' + a.n : ''); gambar(); } }); }, 1000);
    gambar();
  });

  A.register('pomodoro', function (root) {
    var jam = root.querySelector('[data-jam]'), fase = root.querySelector('[data-fase]'), tb = root.querySelector('[data-mulai]'), I = { f: root.querySelector('[data-f]'), i: root.querySelector('[data-i]'), p: root.querySelector('[data-p]') }, hari = new Date().toDateString(), S = ambil('pomodoro', { d: hari, n: 0 }), kini = 'f', akhir = 0, sisa = 0, judul = document.title; if (S.d !== hari) S = { d: hari, n: 0 };
    var N = { f: 'Fokus', i: 'Istirahat', p: 'Istirahat panjang' };
    function tulis() { var s = akhir ? Math.max(0, akhir - Date.now()) : sisa || I[kini].value * 60000; jam.textContent = jmd(Math.ceil(s / 1000) * 1000); fase.textContent = N[kini]; root.querySelector('[data-selesai]').textContent = S.n + ' sesi fokus selesai hari ini'; root.querySelector('[data-panggung]').dataset.mode = kini; if (akhir) { document.title = jam.textContent + ' ' + N[kini]; if (s <= 0) ganti(true); } }
    function ganti(bunyi) { if (kini === 'f') { if (bunyi) { S.n++; simpan('pomodoro', S); } kini = S.n % 4 === 0 && S.n ? 'p' : 'i'; } else kini = 'f'; sisa = 0; if (bunyi) { [523, 659, 784].forEach(function (f, i) { nada(f, i * 0.2, 0.4); }); kabari(N[kini], kini === 'f' ? 'Waktunya fokus lagi.' : 'Waktunya istirahat.'); akhir = Date.now() + I[kini].value * 60000; } else akhir = 0; tb.textContent = akhir ? 'Jeda' : 'Mulai'; tulis(); }
    klik(root, { mulai: function () { audio(); if (akhir) { sisa = akhir - Date.now(); akhir = 0; tb.textContent = 'Lanjutkan'; jaga(false); document.title = judul; } else { akhir = Date.now() + (sisa || I[kini].value * 60000); sisa = 0; tb.textContent = 'Jeda'; jaga(true); if (window.Notification && Notification.permission === 'default') Notification.requestPermission().catch(function () {}); } tulis(); }, lewati: function () { ganti(false); }, nol: function () { akhir = sisa = 0; kini = 'f'; tb.textContent = 'Mulai'; document.title = judul; tulis(); } });
    Object.keys(I).forEach(function (k) { I[k].addEventListener('input', function () { if (!akhir) { sisa = 0; tulis(); } }); }); setInterval(function () { if (akhir) tulis(); }, 250); tulis();
  });

  A.register('metronom', function (root) {
    var bpm = root.querySelector('[data-bpm]'), angka = root.querySelector('[data-angka]'), ketuk = root.querySelector('[data-ketukan]'), titik = root.querySelector('[data-titik]'), tb = root.querySelector('[data-mulai]'), jalan = false, ke = 0, nanti = 0, T = 0, tap = [], IST = [[20, 'Grave'], [45, 'Largo'], [60, 'Adagio'], [76, 'Andante'], [108, 'Moderato'], [120, 'Allegro'], [156, 'Vivace'], [176, 'Presto'], [200, 'Prestissimo']];
    function tulis() { angka.textContent = bpm.value; var n = ''; IST.forEach(function (x) { if (+bpm.value >= x[0]) n = x[1]; }); root.querySelector('[data-istilah]').textContent = n; }
    function kotak() { titik.textContent = ''; for (var i = 0; i < +ketuk.value; i++) titik.appendChild(h('i', { class: i ? '' : 'kuat' })); ke = 0; }
    function jadwal() { while (nanti < ctx.currentTime + 0.12) { var k = ke % +ketuk.value, o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = k ? 880 : 1320; g.gain.setValueAtTime(0.35, nanti); g.gain.exponentialRampToValueAtTime(0.001, nanti + 0.05); o.connect(g); g.connect(ctx.destination); o.start(nanti); o.stop(nanti + 0.06); (function (k, t) { setTimeout(function () { A.$$('i', titik).forEach(function (x, i) { x.classList.toggle('on', i === k); }); }, Math.max(0, (t - ctx.currentTime) * 1000)); })(k, nanti); nanti += 60 / +bpm.value; ke++; } }
    function saklar() { if (!audio()) return; jalan = !jalan; tb.textContent = jalan ? 'Berhenti' : 'Mulai'; clearInterval(T); if (jalan) { ke = 0; nanti = ctx.currentTime + 0.06; T = setInterval(jadwal, 25); } jaga(jalan); }
    klik(root, { mulai: saklar, geser: function (b) { bpm.value = +bpm.value + +b.dataset.geser; tulis(); }, tap: function () { var t = performance.now(); if (tap.length && t - tap[tap.length - 1] > 2000) tap = []; tap.push(t); tap = tap.slice(-6); if (tap.length > 1) { bpm.value = Math.round(60000 / ((tap[tap.length - 1] - tap[0]) / (tap.length - 1))); tulis(); } } });
    bpm.addEventListener('input', tulis); ketuk.addEventListener('change', kotak); tulis(); kotak();
  });

  A.register('hitung-mundur', function (root) {
    var tgl = root.querySelector('[data-tgl]'), jam = root.querySelector('[data-pukul]'), nama = root.querySelector('[data-nama]'), judul = root.querySelector('[data-judul]'), K = ['hari', 'jam', 'menit', 'detik'].map(function (k) { return root.querySelector('[data-n="' + k + '"]'); }), q = new URLSearchParams(location.search), S = ambil('mundur', null), ket = root.querySelector('[data-ket]');
    var acara = A.$$('[data-acara]', root).filter(function (b) { return new Date(b.dataset.acara + 'T00:00:00') > new Date(); }); A.$$('[data-acara]', root).forEach(function (b) { b.hidden = acara.indexOf(b) < 0; });
    if (/^\d{4}-\d\d-\d\d$/.test(q.get('t') || '')) { tgl.value = q.get('t'); jam.value = /^\d\d:\d\d$/.test(q.get('j') || '') ? q.get('j') : '00:00'; nama.value = (q.get('n') || '').slice(0, 60); } else if (S) { tgl.value = S[0]; jam.value = S[1]; nama.value = S[2]; } else if (acara[0]) { tgl.value = acara[0].dataset.acara; nama.value = acara[0].textContent; }
    function tulis() { var t = new Date(tgl.value + 'T' + (jam.value || '00:00') + ':00'), s = t - Date.now(); if (isNaN(s)) return; judul.textContent = (s >= 0 ? 'Menuju ' : 'Sejak ') + (nama.value.trim() || t.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })); var d = Math.floor(Math.abs(s) / 1000); [Math.floor(d / 86400), Math.floor(d % 86400 / 3600), Math.floor(d % 3600 / 60), d % 60].forEach(function (v, i) { K[i].textContent = i ? dua(v) : A.num(v); }); ket.textContent = t.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + (jam.value && jam.value !== '00:00' ? ' pukul ' + jam.value.replace(':', '.') : '') + (s > 0 && d >= 86400 * 14 ? ', sekitar ' + Math.round(d / 604800) + ' minggu lagi' : ''); }
    [tgl, jam, nama].forEach(function (x) { x.addEventListener('input', function () { simpan('mundur', [tgl.value, jam.value, nama.value]); tulis(); }); });
    klik(root, { acara: function (b) { tgl.value = b.dataset.acara; jam.value = '00:00'; nama.value = b.textContent; simpan('mundur', [tgl.value, jam.value, nama.value]); tulis(); }, salin: function () { A.copy(location.origin + location.pathname + '?t=' + tgl.value + (jam.value && jam.value !== '00:00' ? '&j=' + jam.value : '') + (nama.value ? '&n=' + encodeURIComponent(nama.value) : '')); }, penuh: function () { penuh(root.querySelector('[data-panggung]')); } });
    setInterval(tulis, 500); tulis();
  });

  var PAS = ['Legi', 'Pahing', 'Pon', 'Wage', 'Kliwon'], HB = ['Muharam', 'Safar', 'Rabiulawal', 'Rabiulakhir', 'Jumadilawal', 'Jumadilakhir', 'Rajab', 'Syakban', 'Ramadan', 'Syawal', 'Zulkaidah', 'Zulhijah'], JB = ['Sura', 'Sapar', 'Mulud', 'Bakda Mulud', 'Jumadil Awal', 'Jumadil Akhir', 'Rejeb', 'Ruwah', 'Pasa', 'Sawal', 'Dulkangidah', 'Besar'];
  A.register('tanggal-hari-ini', function (root) {
    var pilih = root.querySelector('[data-tgl]'), geser = root.querySelector('[data-geser]'), out = root.querySelector('[data-hasil]');
    function hij(d) { var p = {}; new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC' }).formatToParts(d).forEach(function (x) { p[x.type] = parseInt(x.value, 10); }); return p; }
    function kini() { var n = new Date(); return n.getFullYear() + '-' + dua(n.getMonth() + 1) + '-' + dua(n.getDate()); }
    function tulis() {
      var a = pilih.value.split('-').map(Number); if (a.length < 3) return; var d = new Date(Date.UTC(a[0], a[1] - 1, a[2])), g = +geser.value, q = hij(new Date(d.getTime() + g * 864e5)), j = Math.floor(d / 864e5) + 2440588, awal = Date.UTC(a[0], 0, 1), ke = Math.round((d - awal) / 864e5) + 1, kabisat = (a[0] % 4 === 0 && a[0] % 100 !== 0) || a[0] % 400 === 0, k = new Date(d); k.setUTCDate(k.getUTCDate() + 4 - (k.getUTCDay() || 7)); var mg = Math.ceil(((k - Date.UTC(k.getUTCFullYear(), 0, 1)) / 864e5 + 1) / 7), hr = d.toLocaleDateString('id-ID', { weekday: 'long', timeZone: 'UTC' });
      out.textContent = '';
      [['Masehi', hr + ', ' + d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })], ['Hijriah', q.day + ' ' + HB[q.month - 1] + ' ' + q.year + ' H'], ['Jawa', hr + ' ' + PAS[j % 5] + ', ' + q.day + ' ' + JB[q.month - 1] + ' ' + (q.year + 512)], ['Hari ke', ke + ' dari ' + (kabisat ? 366 : 365) + ', tersisa ' + ((kabisat ? 366 : 365) - ke) + ' hari'], ['Minggu ke', mg + ' tahun ' + k.getUTCFullYear()], ['Format angka', dua(a[2]) + '/' + dua(a[1]) + '/' + a[0] + ' atau ' + pilih.value]].forEach(function (x) { out.appendChild(h('div', null, [h('dt', { text: x[0] }), h('dd', { text: x[1] })])); });
    }
    pilih.value = kini(); pilih.addEventListener('input', tulis); geser.addEventListener('change', tulis);
    klik(root, { hariini: function () { pilih.value = kini(); tulis(); }, salin: function () { A.copy(A.$$('dt', out).map(function (t) { return t.textContent + ': ' + t.nextSibling.textContent; }).join('\n')); }, maju: function (b) { var d = new Date(pilih.value + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + +b.dataset.maju); pilih.value = d.toISOString().slice(0, 10); tulis(); } }); tulis();
  });
})();
