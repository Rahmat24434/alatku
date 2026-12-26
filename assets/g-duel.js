/* Alatku: Duel 2 Pemain. Empat permainan singkat untuk dua orang di satu layar. */
(function () {
  'use strict';
  const A = window.Alatku, h = A.h, M = A.main, NM = ['Biru', 'Merah'], JENIS = { refleks: 'Adu refleks', tekan: 'Adu cepat tekan', hitung: 'Adu hitung', waktu: 'Tebak waktu' };
  A.register('game-2-pemain', function (root) {
    const q = (s) => root.querySelector(s), papan = q('[data-papan]'), tirai = q('[data-tirai]'), mode = q('[data-mode]'), sampai = q('[data-sampai]'), kelas = q('[data-kelas]'), D = (A._du = { fase: 'diam' });
    const sisi = [0, 1].map((i) => { const b = h('b'), s = h('span'), p = h('div', { class: 'du-pil' }), n = h('em', { text: '0' }), el = h('div', { class: 'du-sisi ' + (i ? 'merah' : 'biru'), role: 'button', tabindex: '-1', 'aria-label': 'Sisi pemain ' + NM[i] }, [n, h('div', { class: 'du-isi' }, [b, s, p])]); el.addEventListener('pointerdown', (e) => { if (e.target.closest('.du-pil button')) return; e.preventDefault(); sentuh(i); }); return { el, b, s, p, n }; });
    papan.append(sisi[1].el, sisi[0].el); let skor = [0, 0], tm = [], jalan = false, lalu = [], putaran = 0, terakhir = '';
    const nanti = (f, ms) => { const t = setTimeout(f, ms); tm.push(t); return t; }, bersih = () => { tm.forEach(clearTimeout); tm = []; }, tulis = (i, a, b) => { sisi[i].b.textContent = a; sisi[i].s.textContent = b || ''; }, dua = (a, b) => [0, 1].forEach((i) => tulis(i, a, b)), warna = (k) => { papan.dataset.keadaan = k; }, geser = (v) => papan.style.setProperty('--g', v);
    function hud() { sisi.forEach((s, i) => { s.n.textContent = skor[i]; }); }
    function mulai() { bersih(); papan.querySelectorAll('canvas').forEach((c) => c.remove()); skor = [0, 0]; putaran = 0; lalu = []; terakhir = ''; jalan = true; tirai.hidden = true; hud(); M.bunyi('mulai'); babak(); }
    function babak() {
      bersih(); putaran++; geser(0); sisi.forEach((s) => { s.p.textContent = ''; s.el.classList.remove('menang', 'kalah'); }); let j = mode.value; if (j === 'campur') { const o = Object.keys(JENIS).filter((k) => k !== terakhir); j = o[Math.floor(Math.random() * o.length)]; } terakhir = D.jenis = j; D.fase = 'siap'; warna('siap');
      if (j === 'refleks') { dua('Tunggu…', 'Tekan saat layarnya hijau'); D.fase = 'tunggu'; warna('tunggu'); nanti(() => { D.fase = 'hijau'; D.t = performance.now(); warna('hijau'); dua('TEKAN!'); M.bunyi('hitung'); }, 1400 + Math.random() * 3000); }
      else if (j === 'tekan') { D.p = 0; hitungMundur('Tekan secepatnya!', () => { D.fase = 'tekan'; dua('TEKAN!', 'Dorong garisnya ke sisi lawan'); M.bunyi('mulai'); }); }
      else if (j === 'waktu') { D.target = 3 + Math.floor(Math.random() * 6); D.tekan = [null, null]; dua('Tekan pas di ' + D.target + ' detik', 'Jamnya akan hilang'); nanti(() => { D.fase = 'waktu'; D.t = performance.now(); warna('waktu'); jam(); }, 2300); }
      else { D.salah = [false, false]; hitungMundur('Adu hitung', () => { const s = M.soal(+kelas.value, 'campur', lalu), p = [s.j].concat(s.p.filter((v) => v !== s.j).slice(0, 2)); D.soal = s; D.fase = 'hitung'; warna('hitung'); [0, 1].forEach((i) => { tulis(i, s.t + ' = ?'); M.acak(p).forEach((v, n) => sisi[i].p.append(h('button', { type: 'button', 'data-j': String(v), onpointerdown: (e) => { e.preventDefault(); e.stopPropagation(); jawab(i, v, e.currentTarget); } }, [typeof v === 'number' ? A.num(v) : v, h('small', { text: (i ? 'JKL' : 'ASD')[n] })]))); }); }); }
    }
    function hitungMundur(teks, lanjut) { let n = 3; const t = () => { if (!n) return lanjut(); dua(String(n), teks); M.bunyi('hitung'); n--; nanti(t, 620); }; t(); }
    function jam() { if (D.fase !== 'waktu') return; const s = (performance.now() - D.t) / 1000; [0, 1].forEach((i) => { if (D.tekan[i] == null) tulis(i, s < 1.6 ? s.toFixed(1).replace('.', ',') : '…', 'Tekan pas di ' + D.target + ' detik'); }); if (s > D.target + 4) return nilaiWaktu(); D.raf = requestAnimationFrame(jam); }
    function nilaiWaktu() { D.fase = 'hasil'; const e = D.tekan.map((v) => (v == null ? 99 : Math.abs(v - D.target))), f = (v) => (v == null ? 'tidak menekan' : v.toFixed(2).replace('.', ',') + ' detik'); const m = Math.abs(e[0] - e[1]) < 0.005 ? -1 : e[0] < e[1] ? 0 : 1; menang(m, [f(D.tekan[0]), f(D.tekan[1])]); }
    function sentuh(i) {
      if (!jalan) return; if (D.fase === 'tunggu') { menang(1 - i, i ? ['', 'Terlalu cepat!'] : ['Terlalu cepat!', '']); }
      else if (D.fase === 'hijau') { const ms = Math.round(performance.now() - D.t); menang(i, i ? ['', ms + ' milidetik'] : [ms + ' milidetik', '']); }
      else if (D.fase === 'tekan') { D.p += i ? 1 : -1; const B = 16; geser(D.p / B); M.bunyi('klik'); if (Math.abs(D.p) >= B) menang(D.p < 0 ? 0 : 1, ['', '']); }
      else if (D.fase === 'waktu' && D.tekan[i] == null) { const s = (performance.now() - D.t) / 1000; if (s < 0.5) return; D.tekan[i] = s; tulis(i, 'Tersimpan', 'Tunggu lawan'); M.bunyi('klik'); if (D.tekan[0] != null && D.tekan[1] != null) nilaiWaktu(); }
    }
    function jawab(i, v, b) { if (D.fase !== 'hitung' || D.salah[i]) return; if (v === D.soal.j) menang(i, ['', '']); else { D.salah[i] = true; b.classList.add('keliru'); tulis(i, 'Keliru', 'Tunggu giliran berikutnya'); M.bunyi('salah'); if (D.salah[0] && D.salah[1]) menang(-1, ['', '']); } }
    function menang(i, ket) {
      bersih(); cancelAnimationFrame(D.raf); D.fase = 'hasil'; warna('hasil'); if (D.jenis === 'hitung') sisi.forEach((s) => s.p.querySelectorAll('button').forEach((b) => { b.disabled = true; b.classList.toggle('benar', b.dataset.j === String(D.soal.j)); }));
      if (i < 0) { dua('Seri', ''); [0, 1].forEach((k) => { if (ket[k]) sisi[k].s.textContent = ket[k]; }); } else { skor[i]++; hud(); sisi[i].el.classList.add('menang'); sisi[1 - i].el.classList.add('kalah'); tulis(i, 'Dapat poin!', ket[i]); tulis(1 - i, D.jenis === 'tekan' ? '' : D.jenis === 'waktu' ? 'Kurang tepat' : ket[1 - i] ? ket[1 - i] : 'Kalah cepat', D.jenis === 'waktu' ? ket[1 - i] : ''); M.bunyi('benar'); }
      const habis = Math.max(skor[0], skor[1]) >= +sampai.value; nanti(() => { if (habis) selesai(); else babak(); }, habis ? 1500 : 1900);
    }
    function selesai() { jalan = false; D.fase = 'diam'; const m = skor[0] > skor[1] ? 0 : 1; q('[data-judul]').textContent = NM[m] + ' menang!'; q('[data-ket]').textContent = skor[m] + ' lawan ' + skor[1 - m] + ' dalam ' + putaran + ' babak.'; q('[data-mulai]').textContent = 'Main lagi'; tirai.hidden = false; warna('siap'); geser(0); M.bunyi('menang'); if (M.konfeti) M.konfeti(papan); }
    q('[data-mulai]').addEventListener('click', mulai); [mode, sampai, kelas].forEach((e) => e.addEventListener('change', () => { q('[data-kls]').hidden = !/hitung|campur/.test(mode.value); if (jalan) mulai(); })); A.G.penuh(q('[data-penuh]'), papan); papan.addEventListener('contextmenu', (e) => e.preventDefault()); papan.addEventListener('touchstart', (e) => { if (jalan && !e.target.closest('button')) e.preventDefault(); }, { passive: false });
    document.addEventListener('keydown', (e) => { if (!jalan || e.repeat || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return; const K = { KeyA: [0, 0], KeyS: [0, 1], KeyD: [0, 2], KeyJ: [1, 0], KeyK: [1, 1], KeyL: [1, 2] }[e.code]; if (!K) return; e.preventDefault(); if (D.fase === 'hitung') { const b = sisi[K[0]].p.children[K[1]]; if (b) b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true })); } else sentuh(K[0]); });
    q('[data-kls]').hidden = !/hitung|campur/.test(mode.value); q('[data-judul]').textContent = 'Siap berduel?'; q('[data-ket]').textContent = 'Letakkan HP di tengah. Biru di bawah atau kiri, merah di atas atau kanan.'; dua('', ''); hud(); warna('siap'); D.skor = () => skor; D.sisi = sisi;
  });
})();
