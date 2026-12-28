/* Lab Keamanan Web: mesin latihan. Lima mode (situs, amankan, kode, kasus, penipuan).
   Semua "server", basis data, dan request hanya berjalan di halaman ini; tidak ada yang keluar ke internet. */
(function (w) {
  'use strict';
  const A = w.Alatku, h = A.h, K = w.LABK, L = K.L, e = K.e, KN = 'alatku-lab';
  let maju = {}; try { maju = JSON.parse(localStorage.getItem(KN)) || {}; } catch (x) { /* kosong */ } const simpan = () => { try { localStorage.setItem(KN, JSON.stringify(maju)); } catch (x) { /* penuh */ } };
  const ST = { 200: 'OK', 201: 'Created', 204: 'No Content', 301: 'Moved Permanently', 302: 'Found', 304: 'Not Modified', 400: 'Bad Request', 401: 'Unauthorized', 402: 'Payment Required', 403: 'Forbidden', 404: 'Not Found', 405: 'Method Not Allowed', 409: 'Conflict', 429: 'Too Many Requests', 500: 'Internal Server Error' };
  function urai(t) { t = String(t).replace(/\r/g, ''); const i = t.indexOf('\n\n'), kp = (i < 0 ? t : t.slice(0, i)).split('\n').filter(x => x.trim()), bd = i < 0 ? '' : t.slice(i + 2).trim(), m = /^([A-Za-z]+)\s+(\S.*?)(\s+HTTP\/[\d.]+)?$/.exec((kp.shift() || '').trim()); if (!m) throw new Error('Baris pertama harus berisi metode dan jalur, misalnya GET /akun'); const u = new URL(/^\//.test(m[2]) ? 'https://lab' + m[2] : 'https://lab/' + m[2]), H = {}, c = {}; kp.forEach(b => { const j = b.indexOf(':'); if (j < 1) throw new Error('Baris header ini belum benar: ' + b.slice(0, 40)); H[b.slice(0, j).trim().toLowerCase()] = b.slice(j + 1).trim(); }); (H.cookie || '').split(/;\s*/).forEach(z => { const j = z.indexOf('='); if (j > 0) c[z.slice(0, j).trim()] = z.slice(j + 1); }); return { metode: m[1].toUpperCase(), jalur: u.pathname, alamat: m[2], p: Object.fromEntries(u.searchParams), b: Object.fromEntries(new URLSearchParams(bd)), h: H, c, mentah: t }; }
  K.urai = urai; const mentahJ = r => `HTTP/1.1 ${r.status} ${ST[r.status] || ''}\n` + Object.entries(r.h || {}).map(([a, b]) => a + ': ' + b).join('\n') + '\n\n' + (r.body || '');
  const BOLEH = new Set('H1 H2 H3 P UL OL LI A TABLE THEAD TBODY TR TD TH FORM LABEL INPUT TEXTAREA SELECT OPTION BUTTON PRE CODE U B I SMALL IMG HR BR DIV SPAN'.split(' '));
  function bangun(html, pergi) {
    const d = new DOMParser().parseFromString(html, 'text/html'), o = document.createDocumentFragment();
    const salin = (a, b) => a.childNodes.forEach(n => { if (n.nodeType === 3) { b.append(n.data); return; } if (n.nodeType !== 1) return; if (!BOLEH.has(n.tagName)) { salin(n, b); return; } const x = document.createElement(n.tagName);
      if (n.tagName === 'A') { x.href = '#'; const u = n.getAttribute('href') || '/'; x.title = u; x.addEventListener('click', ev => { ev.preventDefault(); pergi('GET', u); }); }
      if (n.tagName === 'IMG') { x.alt = n.getAttribute('alt') || ''; x.className = 'lk-gb'; x.textContent = '[gambar: ' + (n.getAttribute('alt') || n.getAttribute('src') || '') + ']'; return b.append(h('span', { class: 'lk-gb' }, ['[gambar: ' + (n.getAttribute('alt') || '') + ']'])); }
      if (n.tagName === 'INPUT') { ['name', 'value', 'type', 'maxlength', 'inputmode', 'placeholder'].forEach(k => { if (n.hasAttribute(k)) x.setAttribute(k, n.getAttribute(k)); }); x.autocomplete = 'off'; }
      if (n.tagName === 'TEXTAREA') { ['name', 'rows', 'placeholder'].forEach(k => { if (n.hasAttribute(k)) x.setAttribute(k, n.getAttribute(k)); }); }
      if (n.tagName === 'DIV' || n.tagName === 'SPAN') { const cl = n.getAttribute('class'); if (cl && /^lk-[\w -]+$/.test(cl)) x.className = cl; }
      if (n.tagName === 'FORM') { const m = (n.getAttribute('method') || 'get').toUpperCase(), u = n.getAttribute('action') || '/'; x.addEventListener('submit', ev => { ev.preventDefault(); const q = new URLSearchParams(new FormData(x)).toString(); if (m === 'POST') pergi('POST', u, q); else pergi('GET', u + (q ? '?' + q : '')); }); }
      salin(n, x); b.append(x); });
    salin(d.body, o); return o;
  }
  const bersih = t => String(t == null ? '' : t);

  function pasang(root) {
    const q = s => root.querySelector(s); let sar = { c: '', t: '', k: '', b: false };
    function daftar() { const l = L.filter(x => (!sar.c || (x.n + ' ' + x.r + ' ' + x.k + ' ' + x.lap[0]).toLowerCase().includes(sar.c.toLowerCase())) && (!sar.t || String(x.t) === sar.t) && (!sar.k || x.k === sar.k) && !(sar.b && (maju[x.id] || 0) > 1)); const sl = L.filter(x => (maju[x.id] || 0) > 1).length; q('[data-maju]').textContent = `${sl} dari ${L.length} latihan selesai`; q('[data-batang] i').style.width = sl / L.length * 100 + '%'; q('[data-kisi]').replaceChildren(...(l.length ? l.map(x => { const m = maju[x.id] || 0; return h('li', {}, [h('a', { href: '#' + x.id, class: m > 1 ? 'usai' : '' }, [h('span', { class: 'lk-tk t' + x.t }, [K.TK[x.t]]), h('b', {}, [x.n]), h('span', { class: 'lk-r' }, [x.r]), h('small', {}, [m > 1 ? 'Selesai' : m ? 'Setengah jalan' : x.k])])]); }) : [h('li', { class: 'lk-ks' }, ['Tidak ada latihan yang cocok dengan saringanmu.'])])); }
    [...new Set(L.map(x => x.k))].forEach(k => q('[data-topik]').append(h('option', { value: k }, [k]))); q('[data-cari]').addEventListener('input', ev => { sar.c = ev.target.value.trim(); daftar(); }); q('[data-tingkat]').addEventListener('change', ev => { sar.t = ev.target.value; daftar(); }); q('[data-topik]').addEventListener('change', ev => { sar.k = ev.target.value; daftar(); }); q('[data-belum]').addEventListener('change', ev => { sar.b = ev.target.checked; daftar(); });

    let tutup = null;
    function buka(l) {
      const fokus = document.activeElement, S = {}; let aman = false; if (l.atur) S.atur = l.atur; if (l.db) S.db = w.LABDB.buat(l.db());
      const sisi = h('div', { class: 'lk-tugas lk-pan', 'data-pan': 'tugas' }), utama = [], TAB = [['tugas', 'Tugas']]; let tip = 0;
      const api = { S, l, aman: () => aman, setAman: v => { aman = v; }, temukan, selesai, render: pasangSisi, lapor, pes: m => { pesanUmum.textContent = m || ''; } };
      const pesanUmum = h('p', { class: 'lk-pes', role: 'status' });
      function temukan() { if ((maju[l.id] || 0) < 1) { maju[l.id] = 1; simpan(); } pasangSisi(); const t = sisi.querySelector('.lk-lanjut'); if (t) t.scrollIntoView({ block: 'nearest' }); }
      function selesai() { maju[l.id] = 2; simpan(); pasangSisi(); const z = sisi.querySelector('.lk-akhir'); if (z) z.scrollIntoView({ block: 'nearest' }); }
      function lapor() { const [j, d, u, r] = l.lap; return `Judul: ${j}\nTingkat: ${d}\nAset: ${l.situs || l.mode}\n\nUraian\n${u}\n\nBukti\n${l.buktiLap || (l.ulang ? 'Request berikut diterima oleh server:\n' + l.ulang : 'Hasil pemeriksaan pada latihan.')}\n\nRekomendasi\n${r}`; }
      const MODEFN = { situs: mode_situs, amankan: mode_amankan, kode: mode_kode, kasus: mode_kasus, penipuan: mode_penipuan };
      const M = (MODEFN[l.mode] || mode_situs)();

      // ---------- sidebar ----------
      const kodeIn = h('input', { placeholder: 'LAB{...}', 'aria-label': 'Kode temuan', spellcheck: 'false', autocapitalize: 'off' });
      const tipList = h('ol', { class: 'lk-tips' }), tipBtn = h('button', { type: 'button', class: 'lk-tb' }, ['Beri petunjuk']);
      tipBtn.addEventListener('click', () => { tipList.append(h('li', {}, [l.tips[tip++]])); tipBtn.textContent = 'Petunjuk berikutnya'; if (tip >= (l.tips || []).length) tipBtn.remove(); });
      function pasangSisi() {
        const m = maju[l.id] || 0, blok = [h('h2', {}, [l.n]), h('p', { class: 'lk-inf' }, [K.TK[l.t] + ' · ' + l.k]), h('h3', {}, ['Tugas']), h('p', {}, [l.tugas])];
        if (M.sisiAtas) blok.push(M.sisiAtas(m));
        if (m < 1) { if ((l.tips || []).length) { blok.push(tipList); if (tip < l.tips.length) blok.push(tipBtn); }
          if (l.carikode) blok.push(h('form', { class: 'lk-kode', onsubmit: ev => { ev.preventDefault(); if (kodeIn.value.trim().replace(/\s/g, '') === l.kode) { temukan(); } else pesanUmum.textContent = kodeIn.value.trim() ? 'Kodenya belum cocok. Salin lengkap dengan LAB dan kurungnya.' : 'Tempel kode yang kamu temukan.'; } }, [kodeIn, h('button', {}, ['Periksa kode'])]), pesanUmum);
        }
        if (m >= 1) { blok.push(h('div', { class: 'lk-lanjut' }, [h('h3', {}, ['Kenapa bisa terjadi']), h('p', {}, [l.jelas]), ...resolusi(m)])); }
        blok.push(h('div', { class: 'lk-akhir' })); sisi.replaceChildren(...blok); if (m > 1) akhir();
      }
      function resolusi(m) {
        if (l.kasusAkhir) return kasusAkhir(m);
        if (!l.fix) { if (m < 2) selesai(); return []; }
        return [h('h3', {}, ['Tutup celahnya']), h('p', {}, [l.tanya]), h('div', { class: 'lk-fix' }, l.fix.map(([kk, ok, a]) => { const jj = h('p', { hidden: '' }, [a]), tb = h('button', { type: 'button', onclick: () => { if (m >= 2) return; tb.classList.add(ok ? 'benar' : 'salah'); jj.hidden = false; jj.textContent = (ok ? 'Tepat. ' : 'Belum. ') + a; if (ok) { aman = true; if (M.pascaFix) M.pascaFix(); selesai(); } } }, [h('code', {}, [kk])]); return h('div', {}, [tb, jj]); }))];
      }
      // penyelesaian kasus CSIRT: susun urutan + putusan
      function kasusAkhir() {
        const out = [h('h3', {}, ['Tutup dan laporkan'])]; let urutOK = !l.urut, putOK = (l.putusan || []).map(() => false); const cekSemua = () => { if (urutOK && putOK.every(Boolean) && (maju[l.id] || 0) < 2) selesai(); };
        if (l.urut) { out.push(h('p', {}, [l.urut.minta])); const acak = l.urut.benar.map((x, i) => [x, i]).sort(() => Math.random() - .5); const ul = h('ol', { class: 'lk-urut' }); let arr = acak.map(a => a[0]); const gambar = () => { ul.replaceChildren(...arr.map((x, i) => h('li', {}, [h('span', {}, [x]), h('span', { class: 'lk-naik' }, [h('button', { type: 'button', 'aria-label': 'Naikkan', disabled: i === 0 ? '' : null, onclick: () => { [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]]; cekUrut(); } }, ['↑']), h('button', { type: 'button', 'aria-label': 'Turunkan', disabled: i === arr.length - 1 ? '' : null, onclick: () => { [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]]; cekUrut(); } }, ['↓'])])]))); }; const pesU = h('p', { class: 'lk-pes' }); const cekUrut = () => { gambar(); urutOK = arr.every((x, i) => x === l.urut.benar[i]); pesU.textContent = urutOK ? '' : ''; pesU.className = 'lk-pes'; if (urutOK) { pesU.textContent = 'Urutannya benar.'; pesU.style.color = 'var(--a)'; } cekSemua(); }; gambar(); out.push(ul, h('button', { type: 'button', class: 'lk-tb', onclick: cekUrut }, ['Periksa urutan']), pesU); }
        (l.putusan || []).forEach((pt, pi) => { out.push(h('h3', {}, [pt.q])); const pes = h('p', { class: 'lk-pes' }); out.push(h('div', { class: 'lk-fix' }, pt.pil.map(([tx, ok, a]) => h('button', { type: 'button', onclick: () => { out.forEach(() => { }); const bq = pes.previousSibling; if (ok) { pes.textContent = 'Tepat. ' + (a || ''); pes.style.color = 'var(--a)'; putOK[pi] = true; cekSemua(); } else { pes.textContent = 'Belum. ' + (a || ''); pes.style.color = 'var(--k1)'; } }, class: 'lk-pbtn' }, [tx]))), pes); });
        return out;
      }
      function akhir() { const z = sisi.querySelector('.lk-akhir'); if (!z) return; const i = L.indexOf(l), lj = L.slice(i + 1).concat(L.slice(0, i)).find(x => (maju[x.id] || 0) < 2); z.replaceChildren(h('h3', {}, ['Latihan selesai']), h('p', {}, [M.pesanSelesai ? M.pesanSelesai() : 'Celahnya sudah kamu tutup.']), h('details', {}, [h('summary', {}, ['Contoh laporan temuan']), h('pre', {}, [lapor()]), h('button', { type: 'button', class: 'lk-tb', onclick: async ev => { await A.copy(lapor()); ev.target.textContent = 'Tersalin'; } }, ['Salin laporan'])]), lj ? h('button', { type: 'button', class: 'lk-tb utama', onclick: () => { location.hash = lj.id; } }, ['Lanjut: ' + lj.n]) : h('p', {}, ['Semua latihan sudah selesai.'])); }

      // ---------- cangkang ----------
      const hp = h('nav', { class: 'lk-hp' }, TAB.map(([kk, nn]) => h('button', { type: 'button', onclick: () => hpTab(kk) }, [nn]))), hpTab = kk => { ak.dataset.tab = kk; [...hp.children].forEach((b, i) => b.setAttribute('aria-pressed', String(TAB[i][0] === kk))); };
      const ak = h('div', { class: 'lk m-' + (l.mode || 'situs'), 'data-tab': 'tugas', role: 'dialog', 'aria-modal': 'true', 'aria-label': l.n }, [h('header', {}, [h('button', { type: 'button', class: 'lk-x', onclick: () => { location.hash = ''; } }, ['Semua latihan']), h('b', {}, ['Lab Keamanan Web']), h('button', { type: 'button', class: 'lk-x', onclick: () => { buka(l); } }, ['Ulang dari awal'])]), sisi, ...utama, hp]);
      if (tutup) tutup(1); document.body.append(ak); document.documentElement.classList.add('lk-kunci'); pasangSisi(); hpTab('tugas'); if (M.mulai) M.mulai(); ak.querySelector('.lk-x').focus({ preventScroll: true });
      const escK = ev => { if (ev.key === 'Escape') location.hash = ''; }; ak.addEventListener('keydown', escK);
      tutup = lagi => { ak.remove(); tutup = null; if (!lagi) { document.documentElement.classList.remove('lk-kunci'); daftar(); if (fokus && fokus.isConnected) fokus.focus({ preventScroll: true }); } };
      w.__lab = Object.assign({ l, S, hpTab, maju: () => maju[l.id] || 0 }, M.uji || {});

      // ===================================================================== MODE: SITUS
      function mode_situs() {
        let kuki = Object.assign({}, l.kuki), no = 0, sr = '', ganti = ['', ''], pilih = null; const R = [];
        const layar = h('div', { class: 'lk-hal' }), bilah = h('input', { value: '', 'aria-label': 'Alamat', spellcheck: 'false', autocapitalize: 'off' }), riw = h('tbody'), rq = h('textarea', { spellcheck: 'false', autocapitalize: 'off', 'aria-label': 'Request' }), rs = h('pre', { tabindex: '0', 'aria-label': 'Jawaban server' }), jml = h('span'), pes = pesanUmum;
        const kepala = (m, u, b, x) => { let t = `${m} ${u} HTTP/1.1\nHost: ${l.situs}\nUser-Agent: LabBrowser/1.0`; if (m === 'POST') t += `\nOrigin: https://${l.situs}\nContent-Type: application/x-www-form-urlencoded`; const c = Object.entries(kuki).map(z => z.join('=')).join('; '); if (c) t += '\nCookie: ' + c; Object.entries(x || {}).forEach(([k, v]) => { t += `\n${k}: ${v}`; }); return t + (b ? '\n\n' + b : ''); };
        function jalan(t, dr) { if (ganti[0]) t = t.split(ganti[0]).join(ganti[1]); let r, z; try { r = urai(t); } catch (x) { pes.textContent = x.message; return null; } pes.textContent = ''; try { z = l.server(r, S, aman); } catch (x) { z = { status: 500, h: { 'Content-Type': 'text/html' }, body: '<h1>500</h1><p>Galat tak terduga.</p>' }; if (w.console) console.error(x); } if (!z) z = { status: 404, h: { 'Content-Type': 'text/html' }, body: '<h1>404</h1><p>Halaman tidak ada.</p>' }; const o = { no: ++no, r, z, t, dr }; R.push(o); if (R.length > 300) R.shift(); return o; }
        function terapkan(o) { const s = (o.z.h || {})['Set-Cookie']; if (s) [].concat(s).forEach(sc => { const j = sc.indexOf('='), v = sc.slice(j + 1).split(';')[0]; if (/;\s*Max-Age=0/i.test(sc) || v === 'kosong') delete kuki[sc.slice(0, j)]; else kuki[sc.slice(0, j)] = v; }); }
        function pergi(m, u, b) { if (/^(https?:)?\/\//i.test(u)) { const x = u.replace(/^(https?:)?\/\//i, ''); if (x.split('/')[0] === l.situs) u = '/' + x.split('/').slice(1).join('/'); else { luar(u); return; } } let o = jalan(kepala(m, u, b), 'situs'); if (!o) return; terapkan(o); for (let i = 0; i < 5 && o.z.status === 302; i++) { const ke = o.z.h.Location; if (/^(https?:)?\/\//i.test(ke)) { pilih = o; isiRq(); gambar(); luar(ke); return; } u = ke; o = jalan(kepala('GET', ke), 'situs'); terapkan(o); } alamat(u); tampil(o); (o.z.lanjut || []).forEach(p => jalan(kepala('GET', p), 'situs')); pilih = o; isiRq(); gambar(); }
        const alamat = u => { bilah.value = 'https://' + l.situs + u; };
        const luar = u => { bilah.value = u; layar.replaceChildren(h('div', { class: 'lk-luar' }, [h('h1', {}, ['Kamu meninggalkan ' + l.situs]), h('p', {}, ['Situsnya mengantar pengunjung ke ' + u]), h('button', { type: 'button', onclick: () => pergi('GET', l.mulai) }, ['Kembali ke situs latihan'])])); };
        function tampil(o) { bilah.value = 'https://' + l.situs + o.r.alamat; const ct = (o.z.h || {})['Content-Type'] || ''; layar.replaceChildren(/html/.test(ct) || l.atur ? bangun(o.z.body, pergi) : h('pre', {}, [o.z.body])); layar.scrollTop = 0; }
        function isiRq() { if (pilih) { rq.value = pilih.t; rs.textContent = mentahJ(pilih.z); rs.scrollTop = 0; } }
        function gambar() { const t = sr.toLowerCase(), l2 = R.filter(o => !t || (o.r.metode + ' ' + o.r.alamat + ' ' + o.z.status + ' ' + o.t + ' ' + mentahJ(o.z)).toLowerCase().includes(t)).slice(-150).reverse(); jml.textContent = l2.length + ' request'; riw.replaceChildren(...l2.map(o => h('tr', { class: o === pilih ? 'on' : '', tabindex: '0', onclick: () => { pilih = o; isiRq(); gambar(); }, onkeydown: ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); pilih = o; isiRq(); gambar(); } } }, [h('td', {}, [String(o.no)]), h('td', {}, [o.r.metode]), h('td', { title: o.r.alamat }, [o.r.alamat]), h('td', { class: 's' + String(o.z.status)[0] }, [String(o.z.status)])]))); }
        const kirim = () => { const o = jalan(rq.value, 'ulang'); if (!o) return; terapkan(o); pilih = o; rs.textContent = mentahJ(o.z); tampil(o); gambar(); }; rq.addEventListener('keydown', ev => { if (ev.key === 'Enter' && (ev.ctrlKey || ev.metaKey)) { ev.preventDefault(); kirim(); } });
        const cr = h('input', { type: 'search', placeholder: 'Saring, misalnya 500', 'aria-label': 'Saring riwayat' }); cr.addEventListener('input', () => { sr = cr.value.trim(); gambar(); });
        const g1 = h('input', { 'aria-label': 'Teks yang diganti', placeholder: 'Cari' }), g2 = h('input', { 'aria-label': 'Teks pengganti', placeholder: 'Ganti dengan' }), gset = () => { ganti = [g1.value, g2.value]; }; g1.addEventListener('input', gset); g2.addEventListener('input', gset);
        const b1 = h('input', { 'aria-label': 'Teks atau Base64', spellcheck: 'false' }), b64 = f => () => { try { b1.value = f(b1.value.trim()); pes.textContent = ''; } catch (x) { pes.textContent = 'Isinya bukan Base64 yang benar.'; } };
        utama.push(h('section', { class: 'lk-situs lk-pan', 'data-pan': 'situs', 'aria-label': 'Browser tiruan' }, [h('form', { class: 'lk-bilah', onsubmit: ev => { ev.preventDefault(); let u = bilah.value.trim().replace(new RegExp('^(https?://)?' + l.situs.replace(/\./g, '\\.')), ''); if (!/^\/|^https?:/.test(u)) u = '/' + u; pergi('GET', u); } }, [bilah, h('button', {}, ['Buka'])]), layar]),
          h('section', { class: 'lk-alat lk-pan', 'data-pan': 'alat', 'aria-label': 'Pemeriksa request' }, [h('div', { class: 'lk-riw' }, [h('div', { class: 'lk-jd' }, [h('h3', {}, ['Riwayat']), jml]), cr, h('div', { class: 'lk-tbl' }, [h('table', {}, [riw])])]), h('div', { class: 'lk-rq' }, [h('div', { class: 'lk-jd' }, [h('h3', {}, ['Request']), h('button', { type: 'button', class: 'lk-kirim', title: 'Ctrl+Enter', onclick: kirim }, ['Kirim'])]), rq, pes, l.base64 ? h('div', { class: 'lk-b64' }, [b1, h('button', { type: 'button', onclick: b64(v => atob(decodeURIComponent(v))) }, ['Baca']), h('button', { type: 'button', onclick: b64(v => btoa(v)) }, ['Tulis'])]) : h('details', {}, [h('summary', {}, ['Ganti otomatis di setiap request']), h('div', { class: 'lk-b64' }, [g1, g2])])]), h('div', { class: 'lk-rs' }, [h('div', { class: 'lk-jd' }, [h('h3', {}, ['Jawaban'])]), rs])]));
        TAB.push(['situs', 'Situs'], ['alat', 'Request']);
        l.carikode = l.carikode !== false; // situs: default cari kode
        return { kolom: '3', mulai: () => pergi('GET', l.mulai),
          sisiAtas: l.atur ? () => aturanHdr() : null,
          pascaFix: () => { if (!l.ulang) return; delete S.n; const [a, b] = l.ulang.split('\n\n'), g = a.split('\n'), i = g[0].indexOf(' '), x = {}; g.slice(1).forEach(z => { const j = z.indexOf(':'); x[z.slice(0, j)] = z.slice(j + 2); }); let o; for (let nn = 0; nn < (l.banyak || 1); nn++) { let t = kepala(g[0].slice(0, i), g[0].slice(i + 1), b); Object.entries(x).forEach(([k, v]) => { t = new RegExp('^' + k + ':.*$', 'm').test(t) ? t.replace(new RegExp('^' + k + ':.*$', 'm'), () => k + ': ' + v) : t.replace(/\n\n|$/, mm => `\n${k}: ${v}` + mm); }); o = jalan(t, 'uji'); } pilih = o; isiRq(); tampil(o); gambar(); },
          pesanSelesai: () => aman && l.ulang ? `Server memakai perbaikanmu. Request yang tadi berhasil sekarang dijawab ${pilih ? pilih.z.status : ''}.` : 'Celahnya sudah kamu temukan dan kamu tahu cara menutupnya.',
          uji: { pergi: (m, u, b) => pergi(m, u, b), kirimMentah: t => { rq.value = t; kirim(); }, rqVal: () => rq.value, rsVal: () => rs.textContent, setRq: t => { rq.value = t; }, kuki: () => kuki } };
        function aturanHdr() { const t = h('textarea', { class: 'lk-atur', rows: 8, spellcheck: 'false', 'aria-label': 'Header server' }, [S.atur]); return h('div', {}, [h('h3', {}, ['Pengaturan server']), t, h('button', { type: 'button', class: 'lk-tb', onclick: () => { S.atur = t.value; pergi('GET', l.mulai); hpTab('situs'); } }, ['Simpan dan periksa'])]); }
      }

      // ===================================================================== MODE: AMANKAN
      function mode_amankan() {
        const cfg = Object.assign({}, l.awal); S.cfg = cfg; const hasilEl = h('div', { class: 'lk-cek' }); const bidangEl = h('div', { class: 'lk-bidang' });
        function gambar() { bidangEl.replaceChildren(...l.bidang.map(f => bidang(f))); const P = l.periksa(cfg); hasilEl.replaceChildren(h('h3', {}, ['Pemeriksa keamanan']), h('ul', { class: 'lk-ceklist' }, P.map(([lab, ok]) => h('li', { class: ok ? 'ok' : 'no' }, [h('span', {}, [ok ? '✔' : '•']), lab]))), ...(P.every(x => x[1]) ? [h('p', { class: 'lk-lolos' }, ['Semua aman. Kode: ' + l.kode])] : [])); if (P.every(x => x[1])) temukan(); }
        function bidang(f) { const id = 'cf-' + f.k; if (f.j === 'cek') { const inp = h('input', { type: 'checkbox', id }); inp.checked = !!cfg[f.k]; inp.addEventListener('change', () => { cfg[f.k] = inp.checked; gambar(); }); return h('label', { class: 'lk-cb' }, [inp, h('span', {}, [f.n])]); }
          if (f.j === 'pilih') { const s = h('select', { id }, f.o.map(([v, t]) => h('option', { value: v }, [t]))); s.value = cfg[f.k]; s.addEventListener('change', () => { cfg[f.k] = s.value; gambar(); }); return h('div', { class: 'lk-field' }, [h('label', { for: id }, [f.n]), s]); }
          if (f.j === 'angka') { const n = h('input', { type: 'number', id, value: cfg[f.k] }); n.addEventListener('input', () => { cfg[f.k] = +n.value; gambar(); }); return h('div', { class: 'lk-field' }, [h('label', { for: id }, [f.n]), n]); }
          const t = h('input', { type: 'text', id, value: cfg[f.k] || '', placeholder: f.ph || '' }); t.addEventListener('input', () => { cfg[f.k] = t.value; gambar(); }); return h('div', { class: 'lk-field' }, [h('label', { for: id }, [f.n]), t]); }
        utama.push(h('section', { class: 'lk-konsol lk-pan', 'data-pan': 'konsol' }, [h('div', { class: 'lk-konsol-in' }, [h('h3', {}, [l.konsolJudul || 'Pengaturan']), bidangEl]), hasilEl]));
        TAB.push(['konsol', 'Pengaturan']);
        return { kolom: '2', mulai: gambar, pesanSelesai: () => 'Pengaturannya sudah memenuhi semua pemeriksaan.', uji: { setCfg: (k, v) => { cfg[k] = v; gambar(); }, cfg: () => cfg } };
      }

      // ===================================================================== MODE: KODE
      function mode_kode() {
        const ta = h('textarea', { class: 'lk-editor', spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', 'aria-label': 'Kode' }, [l.kode_awal]); const hasilEl = h('div', { class: 'lk-cek' });
        function periksa() { const P = l.periksa(ta.value); hasilEl.replaceChildren(h('h3', {}, ['Pemeriksa']), h('ul', { class: 'lk-ceklist' }, P.map(([lab, ok]) => h('li', { class: ok ? 'ok' : 'no' }, [h('span', {}, [ok ? '✔' : '•']), lab]))), ...(P.every(x => x[1]) ? [h('p', { class: 'lk-lolos' }, ['Semua lolos. Kode: ' + l.kode])] : [])); if (P.every(x => x[1])) temukan(); }
        utama.push(h('section', { class: 'lk-koding lk-pan', 'data-pan': 'koding' }, [h('div', { class: 'lk-ed' }, [h('div', { class: 'lk-jd' }, [h('h3', {}, [l.berkas || 'kode']), h('button', { type: 'button', class: 'lk-kirim', onclick: periksa }, ['Periksa'])]), ta, l.petunjukKode ? h('p', { class: 'lk-kt' }, [l.petunjukKode]) : '']), hasilEl]));
        TAB.push(['koding', 'Kode']);
        return { kolom: '2', mulai: periksa, pesanSelesai: () => 'Kodenya sudah lolos semua pemeriksaan.', uji: { setKode: t => { ta.value = t; periksa(); }, kodeVal: () => ta.value } };
      }

      // ===================================================================== MODE: KASUS (CSIRT)
      function mode_kasus() {
        l.carikode = true; l.kasusAkhir = true; const wrap = h('div', { class: 'lk-bukti' }); const tabs = h('div', { class: 'lk-btab' }); let akt = 0;
        function pilih(i) { akt = i; [...tabs.children].forEach((b, n) => b.setAttribute('aria-selected', String(n === i))); const bk = l.bukti[i]; wrap.replaceChildren(render(bk)); }
        function render(bk) {
          if (bk.j === 'log') { const cari = h('input', { type: 'search', class: 'lk-cari2', placeholder: 'Saring baris, misalnya /admin atau 500', 'aria-label': 'Saring log' }); const pre = h('pre', { class: 'lk-logpre' }); const gb = () => { const t = cari.value.toLowerCase(); pre.replaceChildren(...bk.baris.filter(b => !t || b.toLowerCase().includes(t)).map(b => h('div', { class: 'lk-logbaris' }, [b]))); }; cari.addEventListener('input', gb); gb(); return h('div', { class: 'lk-logwrap' }, [h('div', { class: 'lk-jd' }, [h('h3', {}, [bk.nama]), h('small', {}, [bk.baris.length + ' baris'])]), cari, h('div', { class: 'lk-logbox' }, [pre])]); }
          if (bk.j === 'halaman') return h('div', { class: 'lk-bkhal' }, [h('div', { class: 'lk-jd' }, [h('h3', {}, [bk.nama])]), h('div', { class: 'lk-hal' }, [bangun(bk.html, () => { })])]);
          if (bk.j === 'tabel') return h('div', {}, [h('div', { class: 'lk-jd' }, [h('h3', {}, [bk.nama])]), h('table', { class: 'lk-dtabel' }, [h('thead', {}, [h('tr', {}, bk.kolom.map(k => h('th', {}, [k])))]), h('tbody', {}, bk.baris.map(r => h('tr', {}, r.map(c => h('td', {}, [bersih(c)])))))])]);
          return h('div', { class: 'lk-teksbukti' }, [h('div', { class: 'lk-jd' }, [h('h3', {}, [bk.nama])]), h('pre', {}, [bk.teks])]);
        }
        l.bukti.forEach((bk, i) => tabs.append(h('button', { type: 'button', role: 'tab', 'aria-selected': String(i === 0), onclick: () => pilih(i) }, [bk.nama])));
        utama.push(h('section', { class: 'lk-kasus lk-pan', 'data-pan': 'bukti' }, [tabs, wrap]));
        TAB.push(['bukti', 'Bukti']); pilih(0);
        return { kolom: '2', pesanSelesai: () => 'Rangkaian kejadian sudah tersusun dan tindakannya tepat.', uji: { pilihBukti: pilih } };
      }

      // ===================================================================== MODE: PENIPUAN
      function mode_penipuan() {
        const barangEl = h('div', { class: 'lk-barang' }); let dipilih = new Set(); const pesT = h('p', { class: 'lk-pes', role: 'status' });
        function render() { barangEl.replaceChildren(...l.bahan.map(bahan)); }
        function bahan(b) {
          if (b.j === 'email') return h('div', { class: 'lk-email' }, [h('table', { class: 'lk-ehdr' }, [h('tbody', {}, [['Dari', b.dari], ['Ke', b.ke || 'kamu@contoh.go.id'], ['Judul', b.judul]].map(([a, v]) => h('tr', {}, [h('td', {}, [a]), h('td', {}, [v])]))) ]), h('div', { class: 'lk-ebody lk-hal' }, [bangun(b.isi, () => { })])]);
          if (b.j === 'url') return h('div', { class: 'lk-urlbar' }, [h('span', { class: 'lk-gembok' }, [b.gembok === false ? '⚠' : '🔒']), h('code', {}, [b.url])]);
          if (b.j === 'pesan') return h('div', { class: 'lk-chat' }, [h('div', { class: 'lk-chatn' }, [b.nama]), ...b.baris.map(x => h('div', { class: 'lk-gel' + (x[0] === 'k' ? ' kiri' : ' kanan') }, [x[1]]))]);
          if (b.j === 'sertifikat') return h('div', { class: 'lk-sert' }, [h('h3', {}, ['Rincian sertifikat']), h('table', {}, [h('tbody', {}, b.rows.map(([a, v]) => h('tr', {}, [h('td', {}, [a]), h('td', {}, [v])])))])]);
          return h('div', { class: 'lk-bkhal' }, [h('div', { class: 'lk-hal' }, [bangun(b.isi || '', () => { })])]);
        }
        utama.push(h('section', { class: 'lk-tipu lk-pan', 'data-pan': 'barang' }, [barangEl]));
        TAB.push(['barang', 'Barang bukti']); render();
        return { kolom: '2', pesanSelesai: () => 'Tanda-tandanya sudah kamu kenali.',
          sisiAtas: (m) => { if (m >= 1) return ''; const kotak = h('div', { class: 'lk-tanda' }, l.tanda.map(([tx], i) => { const cb = h('input', { type: 'checkbox', id: 'tn' + i }); cb.addEventListener('change', () => { if (cb.checked) dipilih.add(i); else dipilih.delete(i); }); return h('label', { class: 'lk-cb' }, [cb, h('span', {}, [tx])]); })); return h('div', {}, [h('h3', {}, ['Tanda bahaya']), h('p', {}, ['Centang semua yang mencurigakan, lalu periksa.']), kotak, h('button', { type: 'button', class: 'lk-tb', onclick: () => { const benar = l.tanda.map((t, i) => t[1] ? i : -1).filter(i => i >= 0); const kurang = benar.filter(i => !dipilih.has(i)), salah = [...dipilih].filter(i => !l.tanda[i][1]); if (!kurang.length && !salah.length) { temukan(); } else pesT.textContent = salah.length ? 'Ada yang kamu tandai padahal wajar. Periksa lagi.' : 'Masih ada tanda bahaya yang terlewat.'; } }, ['Periksa tanda']), pesT]); },
          uji: { pilihTanda: arr => { dipilih = new Set(arr); }, periksaTanda: () => { const benar = l.tanda.map((t, i) => t[1] ? i : -1).filter(i => i >= 0); if (benar.every(i => dipilih.has(i)) && [...dipilih].every(i => l.tanda[i][1])) temukan(); } } };
      }
    }

    const rute = () => { const l = L.find(x => x.id === location.hash.slice(1)); if (l) buka(l); else if (tutup) tutup(); }; w.addEventListener('hashchange', rute); daftar(); rute();
  }
  A.register('lab-keamanan', pasang);
})(window);
