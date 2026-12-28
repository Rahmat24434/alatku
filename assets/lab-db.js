/* Lab Keamanan Web: basis data kecil + penafsir SQL untuk mengajarkan SQL injection di atas data palsu.
   Semua di browser. Jalur aman memakai tanda ? (seperti prepared statement); jalur rawan menggabung teks
   sehingga masukan pengguna ikut dibaca sebagai perintah. Ini alat ajar, bukan basis data sungguhan. */
(function (w) {
  'use strict';
  // ---- penafsir SELECT kecil ----
  function token(sql, params) {
    const T = []; let i = 0, pi = 0; const n = sql.length;
    while (i < n) {
      const c = sql[i];
      if (c === ' ' || c === '\t' || c === '\n' || c === '\r') { i++; continue; }
      if (c === '-' && sql[i + 1] === '-') break;      // komentar sampai akhir baris (satu baris di sini)
      if (c === '#') break;
      if (c === '/' && sql[i + 1] === '*') { const e = sql.indexOf('*/', i + 2); i = e < 0 ? n : e + 2; continue; }
      if (c === "'" || c === '"') { let s = '', j = i + 1; for (; j < n; j++) { if (sql[j] === c) { if (sql[j + 1] === c) { s += c; j++; } else break; } else s += sql[j]; } if (j >= n) throw new Error("tanda petik tidak ditutup"); T.push({ t: 'nilai', v: s }); i = j + 1; continue; }
      if (c === '?') { if (!params || pi >= params.length) throw new Error('parameter kurang'); T.push({ t: 'nilai', v: params[pi++] }); i++; continue; }
      if (c >= '0' && c <= '9') { let j = i; while (j < n && /[0-9.]/.test(sql[j])) j++; T.push({ t: 'nilai', v: +sql.slice(i, j) }); i = j; continue; }
      if (/[A-Za-z_]/.test(c)) { let j = i; while (j < n && /[A-Za-z0-9_.]/.test(sql[j])) j++; const kata = sql.slice(i, j); T.push({ t: 'kata', v: kata, b: kata.toUpperCase() }); i = j; continue; }
      if (c === '<' && sql[i + 1] === '>') { T.push({ t: 'op', v: '<>' }); i += 2; continue; }
      if (c === '!' && sql[i + 1] === '=') { T.push({ t: 'op', v: '<>' }); i += 2; continue; }
      if ((c === '<' || c === '>') && sql[i + 1] === '=') { T.push({ t: 'op', v: c + '=' }); i += 2; continue; }
      if ('=<>'.includes(c)) { T.push({ t: 'op', v: c }); i++; continue; }
      if (c === '(' || c === ')' || c === ',' || c === '*') { T.push({ t: c }); i++; continue; }
      throw new Error('tanda tidak dikenal: ' + c);
    }
    return T;
  }
  function samaKunci(a, b) { return String(a).toLowerCase() === String(b).toLowerCase(); }
  // bangun pohon syarat dari token WHERE
  function parse(T) {
    let i = 0;
    const lihat = () => T[i], makan = () => T[i++];
    function nilai() { const t = makan(); if (!t) throw new Error('syarat belum lengkap'); if (t.t === 'nilai') return { k: 'tetap', v: t.v }; if (t.t === 'kata') { if (t.b === 'NULL') return { k: 'tetap', v: null }; if (t.b === 'TRUE') return { k: 'tetap', v: 1 }; if (t.b === 'FALSE') return { k: 'tetap', v: 0 }; return { k: 'kolom', v: t.v }; } if (t.t === '(') { const e = ekspr(); if (!lihat() || lihat().t !== ')') throw new Error('kurung tidak ditutup'); makan(); return e; } throw new Error('syarat tidak dimengerti'); }
    function banding() { const a = nilai(); const t = lihat(); if (t && t.t === 'op') { makan(); const b = nilai(); return { k: 'band', op: t.v, a, b }; } return a; }
    function dan() { let a = banding(); while (lihat() && lihat().t === 'kata' && lihat().b === 'AND') { makan(); a = { k: 'dan', a, b: banding() }; } return a; }
    function ekspr() { let a = dan(); while (lihat() && lihat().t === 'kata' && lihat().b === 'OR') { makan(); a = { k: 'atau', a, b: dan() }; } return a; }
    const e = ekspr(); if (i < T.length) throw new Error('ada bagian WHERE yang tidak terbaca'); return e;
  }
  function nilaiDari(n, baris) { if (n.k === 'tetap') return n.v; if (n.k === 'kolom') { const k = Object.keys(baris).find(x => samaKunci(x, n.v) || samaKunci(x, n.v.split('.').pop())); return k ? baris[k] : null; } return hitung(n, baris) ? 1 : 0; }
  function hitung(n, baris) {
    if (n.k === 'dan') return hitung(n.a, baris) && hitung(n.b, baris);
    if (n.k === 'atau') return hitung(n.a, baris) || hitung(n.b, baris);
    if (n.k === 'band') { const a = nilaiDari(n.a, baris), b = nilaiDari(n.b, baris); const sa = a == null ? '' : a, sb = b == null ? '' : b; const num = typeof a === 'number' && typeof b === 'number'; const x = num ? a : String(sa), y = num ? b : String(sb); switch (n.op) { case '=': return x == y; case '<>': return x != y; case '<': return x < y; case '>': return x > y; case '<=': return x <= y; case '>=': return x >= y; } return false; }
    // nilai tunggal sebagai syarat: benar jika "truthy" ala SQL
    const v = nilaiDari(n, baris); return !!v && v !== '0' && v !== 0;
  }
  function pecahKolom(T) { // dari token setelah SELECT sampai FROM
    const kol = []; let cur = []; for (const t of T) { if (t.t === ',') { kol.push(cur); cur = []; } else cur.push(t); } if (cur.length) kol.push(cur); return kol; }
  function jalankanSatu(T, tabel) {
    // T: token satu SELECT (tanpa UNION). bentuk: SELECT <kolom> FROM <tabel> [WHERE <syarat>]
    if (!T[0] || T[0].b !== 'SELECT') throw new Error('bukan perintah SELECT');
    let i = 1; const kolT = []; while (i < T.length && !(T[i].t === 'kata' && T[i].b === 'FROM')) kolT.push(T[i++]);
    if (i >= T.length) throw new Error('kata FROM tidak ada');
    i++; if (!T[i] || T[i].t !== 'kata') throw new Error('nama tabel tidak ada'); const namaT = T[i++].v;
    const data = tabel[Object.keys(tabel).find(x => samaKunci(x, namaT))] || null; if (!data) throw new Error('tabel ' + namaT + ' tidak ada');
    let syarat = null; if (i < T.length) { if (T[i].t === 'kata' && T[i].b === 'WHERE') { syarat = parse(T.slice(i + 1)); } else throw new Error('ada kata yang tidak dimengerti dekat ' + (T[i].v || T[i].t)); }
    const baris = data.filter(r => !syarat || hitung(syarat, r));
    const kolom = pecahKolom(kolT), bintang = kolom.length === 1 && kolom[0][0] && kolom[0][0].t === '*';
    const nama = bintang ? (data[0] ? Object.keys(data[0]) : []) : kolom.map((kk, n) => kk[0] && kk[0].t === 'kata' ? kk[0].v.split('.').pop() : 'k' + (n + 1));
    const nilai = baris.map(r => bintang ? Object.keys(r).map(k => r[k]) : kolom.map(kk => { const t0 = kk[0]; if (t0.t === 'nilai') return t0.v; const key = Object.keys(r).find(x => samaKunci(x, t0.v.split('.').pop())); return key ? r[key] : null; }));
    return { nama, nilai, lebar: bintang ? nama.length : kolom.length };
  }
  function jalankan(sql, params, tabel) {
    const T = token(sql, params);
    if (!T.length) throw new Error('perintah kosong');
    // pisah di UNION [ALL] SELECT
    const seg = []; let cur = [];
    for (let i = 0; i < T.length; i++) { if (T[i].t === 'kata' && T[i].b === 'UNION') { let j = i + 1; if (T[j] && T[j].b === 'ALL') j++; if (T[j] && T[j].b === 'SELECT') { seg.push(cur); cur = []; i = j - 1; continue; } } cur.push(T[i]); }
    seg.push(cur);
    let kunci = null, hasil = []; // UNION menyatukan baris berdasarkan posisi kolom, bukan nama
    for (const s of seg) { const r = jalankanSatu(s, tabel); if (kunci == null) kunci = r.nama.length ? r.nama : Array.from({ length: r.lebar }, (_, i) => 'k' + (i + 1)); else if (r.lebar !== kunci.length) throw new Error('jumlah kolom pada UNION tidak sama'); r.nilai.forEach(vs => { const o = {}; kunci.forEach((k, i) => { o[k] = vs[i]; }); hasil.push(o); }); }
    return hasil;
  }
  // ---- objek basis data ----
  function buat(seed) {
    const tabel = {}; for (const k in seed) tabel[k] = seed[k].map(r => Object.assign({}, r));
    return {
      t: tabel,
      // jalur rawan: seluruh SQL sudah berupa teks (masukan pengguna ikut tergabung di dalamnya)
      rawan(sql) { return jalankan(sql, null, tabel); },
      // jalur aman: ? diisi nilai apa adanya, tidak ditafsirkan sebagai SQL
      aman(sql, params) { return jalankan(sql, params || [], tabel); },
      tambah(nama, baris) { (tabel[Object.keys(tabel).find(x => samaKunci(x, nama))] || (tabel[nama] = [])).push(Object.assign({}, baris)); },
      semua(nama) { return tabel[Object.keys(tabel).find(x => samaKunci(x, nama))] || []; }
    };
  }
  w.LABDB = { buat, jalankan: (sql, params, seed) => jalankan(sql, params, seed) };
})(typeof window !== 'undefined' ? window : globalThis);
