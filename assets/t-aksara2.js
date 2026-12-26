/* Alatku: aksara Bali, Lontara, dan Arab Melayu. Fungsi pengubahnya dipakai juga saat situs dibangun. */
(function (w) {
  'use strict';
  var A = w.Alatku = w.Alatku || {}, pecah = A.aksaraPecah;

  /* ---------- aksara Bali ---------- */
  var BK = { h: 'ᬳ', n: 'ᬦ', c: 'ᬘ', r: 'ᬭ', k: 'ᬓ', d: 'ᬤ', t: 'ᬢ', s: 'ᬲ', w: 'ᬯ', l: 'ᬮ', m: 'ᬫ', g: 'ᬕ', b: 'ᬩ', ng: 'ᬗ', p: 'ᬧ', j: 'ᬚ', y: 'ᬬ', ny: 'ᬜ', f: 'ᬧ', v: 'ᬯ', z: 'ᬚ', q: 'ᬓ', x: 'ᬓ᭄ᬲ' }, BV = { a: '', i: 'ᬶ', u: 'ᬸ', 'é': 'ᬾ', e: 'ᭂ', o: 'ᭀ' }, ADEG = '᭄';
  var BTETAP = [[/\bom swast[iy]ast[iy]?u\b/g, 'ᬒᬁ ᬲ᭄ᬯᬲ᭄ᬢ᭄ᬬᬲ᭄ᬢᬸ'], [/\bom (santih|canti|shanti|santi)h? \1h? \1h? om\b/g, 'ᬒᬁ ᬰᬵᬦ᭄ᬢᬶᬄ ᬰᬵᬦ᭄ᬢᬶᬄ ᬰᬵᬦ᭄ᬢᬶᬄ ᬒᬁ'], [/\bom\b/g, 'ᬒᬁ']];
  A.keBali = function (teks, o) {
    o = o || {}; var t = String(teks).toLowerCase(), simpan = []; BTETAP.forEach(function (b) { t = t.replace(b[0], function () { simpan.push(b[1]); return String.fromCharCode(0xE000 + simpan.length - 1); }); });
    var T = pecah(t, ['ng', 'ny'], o.taling), out = '', vok = '', i;
    for (i = 0; i < T.length; i++) {
      var j = T[i][0], v = T[i][1], n = T[i + 1] || ['', ''], n2 = T[i + 2] || ['', ''];
      if (j === 'k') {
        if (v === 'n' && n[0] === 'k' && (n[1] === 'c' || n[1] === 'j')) v = 'ny';
        if (n[0] === 'v') { if (n[1] === 'e' && (v === 'r' || v === 'l')) out += v === 'r' ? 'ᬋ' : 'ᬍ'; else out += BK[v] + BV[n[1]]; vok = n[1]; i++; continue; }
        if (!(vok && (v === 'ng' || v === 'r' || v === 'h')) && n[0] === 'k' && n[1] === 'r' && n2[0] === 'v' && n2[1] === 'e') { out += BK[v] + 'ᬺ'; vok = 'e'; i += 2; continue; }
        if (vok && (v === 'ng' || v === 'r' || v === 'h')) out += v === 'ng' ? 'ᬂ' : v === 'r' ? 'ᬃ' : 'ᬄ'; else out += BK[v] + ADEG; vok = ''; continue;
      }
      if (j === 'v') { var bw = !vok ? 'ᬳ' : (vok === 'i' || vok === 'é') && /[aou]/.test(v) ? 'ᬬ' : (vok === 'u' || vok === 'o') && /[aié]/.test(v) ? 'ᬯ' : 'ᬳ'; out += bw + BV[v]; vok = v; continue; }
      vok = ''; if (j === 'd') out += '᭞' + v.split('').map(function (c) { return String.fromCharCode(0x1B50 + +c); }).join('') + '᭞'; else if (j === 's') { if (!o.tanpaSpasi || v === '\n') out += v; } else if (v >= '\uE000' && v <= '\uE0FF') out += simpan[v.charCodeAt(0) - 0xE000]; else out += v === ',' ? '᭞' : v === '.' ? '᭟' : v;
    }
    return out;
  };
  var KB = {}; Object.keys(BK).forEach(function (k) { if (BK[k].length === 1 && 'fvzq'.indexOf(k) < 0) KB[BK[k]] = k; }); Object.assign(KB, { 'ᬔ': 'k', 'ᬖ': 'g', 'ᬙ': 'c', 'ᬛ': 'j', 'ᬝ': 't', 'ᬞ': 't', 'ᬟ': 'd', 'ᬠ': 'd', 'ᬡ': 'n', 'ᬣ': 't', 'ᬥ': 'd', 'ᬨ': 'p', 'ᬪ': 'b', 'ᬰ': 's', 'ᬱ': 's' });
  A.dariBali = function (teks) {
    var out = '', awal = true, V = { 'ᬶ': 'i', 'ᬷ': 'i', 'ᬸ': 'u', 'ᬹ': 'u', 'ᬾ': 'é', 'ᬿ': 'ai', 'ᭀ': 'o', 'ᭁ': 'au', 'ᭂ': 'e', 'ᭃ': 'eu', 'ᬺ': 're', 'ᬻ': 're' }, S = { 'ᬅ': 'a', 'ᬆ': 'a', 'ᬇ': 'i', 'ᬈ': 'i', 'ᬉ': 'u', 'ᬊ': 'u', 'ᬋ': 're', 'ᬌ': 're', 'ᬍ': 'le', 'ᬎ': 'le', 'ᬏ': 'é', 'ᬐ': 'ai', 'ᬑ': 'o', 'ᬒ': 'o' };
    Array.from(teks).forEach(function (c) {
      if (KB[c]) { out += (KB[c] === 'h' && awal ? '' : KB[c]) + 'a'; awal = false; } else if (S[c]) { out += S[c]; awal = false; } else if (c === ADEG) out = out.replace(/a$/, ''); else if (V[c]) out = out.replace(/a$/, '') + V[c]; else if (c === 'ᬵ') { /* tedung: a panjang */ } else if (c === 'ᬂ') out += 'ng'; else if (c === 'ᬁ' || c === 'ᬀ') out += 'm'; else if (c === 'ᬃ') out += 'r'; else if (c === 'ᬄ') out += 'h'; else if (c >= '᭐' && c <= '᭙') out += c.charCodeAt(0) - 0x1B50; else { out += c === '᭞' ? ',' : c === '᭟' ? '.' : c; awal = true; }
    });
    return out.replace(/,(\d+),/g, '$1').replace(/ny(?=[cj])/g, 'n');
  };

  /* ---------- aksara Lontara (Bugis dan Makassar) ---------- */
  var LK = { k: 'ᨀ', g: 'ᨁ', ng: 'ᨂ', p: 'ᨄ', b: 'ᨅ', m: 'ᨆ', t: 'ᨈ', d: 'ᨉ', n: 'ᨊ', c: 'ᨌ', j: 'ᨍ', ny: 'ᨎ', y: 'ᨐ', r: 'ᨑ', l: 'ᨒ', w: 'ᨓ', s: 'ᨔ', h: 'ᨖ', f: 'ᨄ', v: 'ᨓ', z: 'ᨍ', q: 'ᨀ', x: 'ᨔ', ngk: 'ᨃ', mp: 'ᨇ', nr: 'ᨋ', nc: 'ᨏ' }, LV = { a: '', i: 'ᨗ', u: 'ᨘ', 'é': 'ᨙ', o: 'ᨚ', e: 'ᨛ' };
  A.keLontara = function (teks, o) {
    o = o || {}; var bugis = o.jenis !== 'makassar', T = pecah(String(teks).replace(/[\u2019'`]/g, ''), bugis ? ['ng', 'ny', 'mp', 'nr', 'nc'] : ['ng', 'ny'], o.taling || !bugis), out = '', i;
    for (i = 0; i < T.length; i++) { var j = T[i][0], v = T[i][1], n = T[i + 1] || ['', '']; if (j === 'k') { if (bugis && v === 'ng' && n[0] === 'k' && n[1] === 'k' && (T[i + 2] || [''])[0] === 'v') { v = 'ngk'; i++; n = T[i + 1]; } if (n[0] === 'v') { out += LK[v] + LV[n[1]]; i++; } continue; /* huruf mati tidak ditulis */ } if (j === 'v') { out += 'ᨕ' + LV[v]; continue; } if (j === 's' || j === 'd') out += v; else out += v === '.' ? '᨟' : v === ',' ? '᨞' : v; }
    return out;
  };
  var KL = {}; Object.keys(LK).forEach(function (k) { if ('fvzqx'.indexOf(k) < 0) KL[LK[k]] = k; }); KL['ᨕ'] = '';
  A.dariLontara = function (teks) { var out = '', V = { 'ᨗ': 'i', 'ᨘ': 'u', 'ᨙ': 'é', 'ᨚ': 'o', 'ᨛ': 'e' }; Array.from(teks).forEach(function (c) { if (c in KL) out += KL[c] + 'a'; else if (V[c]) out = out.replace(/a$/, '') + V[c]; else out += c === '᨞' ? ',' : c === '᨟' ? '.' : c; }); return out; };

  /* ---------- Arab Melayu ---------- */
  function daftar(s) { var o = {}; s.trim().split(/\s*;\s*/).forEach(function (x) { var i = x.indexOf('='); x.slice(0, i).split(',').forEach(function (k) { o[k.trim()] = x.slice(i + 1).trim(); }); }); return o; }
  var MD = daftar("ada=اد;itu=ايت;ini=اين;dan=دان;yang=يڠ;dari=دري;daripada=درڤد;kepada=کڤد;pada=ڤد;aku=اکو;dia=دي;ia=اي;kita=کيت;mereka=مريک;anda=اندا;tiada=تياد;akan=اکن;jika=جک;maka=مک;bahwa,bahawa=بهاوا;supaya=سوڤاي;seperti=سڤرتي;sebagai=سباݢاي;atau=اتاو;tetapi=تتاڤي;saja=ساج;manusia=مأنسي;Allah,allah=الله;islam=اسلام;muslim=مسلم;quran,qur'an,alquran=القرءان;masjid=مسجد;salam=سلام;selamat=سلامت;assalamualaikum,assalamu'alaikum=السلام عليکم;waalaikumsalam,wa'alaikumsalam=وعليکم السلام;doa=دعاء;ilmu=علمو;kitab=کتاب;dunia=دنيا;akhirat=اخيرة;syukur=شکور;alhamdulillah=الحمد لله;bismillah=بسم الله;insyaallah=ان شاء الله;amin=امين;maaf=معاف;ahad,minggu=احد;senin=اثنين;selasa=ثلاث;rabu=رابو;kamis=خميس;jumat,jum'at=جمعة;sabtu=سبتو;muhammad=محمد;ustaz,ustad=استاذ;adat=عادة;akal=عقل;alam=عالم;adil=عادل;hadir=حاضر;hukum=حکوم;hak=حق;hikmah=حکمه;sabar=صبر;sah=صح;sahabat=صحابت;sholawat,selawat,salawat=صلوات;sholat,salat,shalat,solat=صلاة;zakat=زکاة;haji=حاج;umrah=عمره;wajib=واجب;sunat,sunah,sunnah=سنة;halal=حلال;haram=حرام;melayu=ملايو;arab=عرب;air=اير;mulai=مولاءي;mau=ماءو;tahu=تاهو;bau=باءو;mohon=موهون;musyawarah=مشاورة;nabi=نبي;rasul=رسول;malaikat=ملائکة;tobat,taubat=توبة;iman=ايمان;ibadah=عبادة;fitrah=فطرة;rezeki=رزقي;waktu=وقتو;khabar,kabar=خبر;rahmat=رحمت;berkat=برکت;nasihat=نصيحة;umur=عمور;sultan=سلطان;ramadan,ramadhan=رمضان;syawal=شوال;subuh=صبح;zuhur=ظهور;asar=عصر;magrib,maghrib=مغرب;isya=عشاء;riau=رياو;jawa=جاوا;peta=ڤتا;merdeka=مرديک;saudara=ساودارا;engkau=اڠکاو");
  var TALING = {}; ("merdéka soré méja bébék saté témpé lélé nénék kakék mérah hébat désa béda élok ékor énak lébar gésér héran bécak pendék monyét émbér karét dompét corét rokét léhér keréta ésok és pésta kécap kopér sepéda céria gedé ténda ténis séndok tétés sépak bénténg méwah léwat séwa déwa déwi déwan bélok bésok kéju jélék kelédai éjaan éja mésra wésél pérs ésa étika modérn geréja konférénsi komputér réstoran hotél péna pétak séng léréng séhat séréal téko téks téh téma témbok téngok séram ékonomi kaléng oléng goréng kécoak séntér lésu bébas élégan réda réla rékan kafé boléh oléh toléh bérés béngkok dérét éncér gémbok hémat lélang léna nékat régu témbak térong rékor témpo tés céwék mérk kué pénsil paké akuarél panél hélm péci bédak lécét").split(' ').forEach(function (x) { TALING[x.replace(/é/g, 'e')] = x; });
  var HK = { b: 'ب', c: 'چ', d: 'د', f: 'ف', g: 'ڬ', h: 'ه', j: 'ج', k: 'ک', l: 'ل', m: 'م', n: 'ن', p: 'ڤ', q: 'ق', r: 'ر', s: 'س', t: 'ت', v: 'ۏ', w: 'و', x: 'کس', y: 'ي', z: 'ز', ng: 'ڠ', ny: 'ڽ', sy: 'ش', kh: 'خ', gh: 'غ', '-': '' };
  function token(k) { var o = [], i = 0; while (i < k.length) { var d = k.substr(i, 2); if (/^(ng|ny|sy|kh|gh)$/.test(d)) { o.push(d); i += 2; } else o.push(k.charAt(i++)); } return o; }
  function suku(k) { // [{o: konsonan awal, v: vokal, c: konsonan akhir, d: diftong}]
    var T = token(k), V = [], S = [], i, j; for (i = 0; i < T.length; i++) if (/^[aiueoé]$/.test(T[i])) V.push(i); if (!V.length) return null; var mulai = 0; for (i = 0; i < V.length; i++) { var p = V[i], q = V[i + 1], s = { o: T.slice(mulai, p), v: T[p], c: [], d: '' }; if (q === p + 1 && /^(ai|au|oi)$/.test(T[p] + T[q]) && (q === T.length - 1 || (T[q + 1] && !/[aiueoé]/.test(T[q + 1]) && T[q + 2] && /^[aiueoé]$/.test(T[q + 2])))) { s.d = T[q]; i++; mulai = q + 1; S.push(s); q = V[i + 1]; if (q == null) { s.c = T.slice(mulai); } continue; } if (q == null) { s.c = T.slice(p + 1); S.push(s); break; } var tengah = T.slice(p + 1, q), n = tengah.length; if (n < 2) mulai = p + 1; else if (n === 2) { j = /^[lr]$/.test(tengah[1]) && /^(b|p|t|d|k|g|f)$/.test(tengah[0]) ? 0 : 1; s.c = tengah.slice(0, j); mulai = p + 1 + j; } else { s.c = tengah.slice(0, 1); mulai = p + 2; } S.push(s); } return S;
  }
  var DERLUNG = /^(d|r|l|w|ng)$/, ASING = /(politik|teknik|musik|plastik|pabrik|fisik|publik|elektronik|logistik|grafik|klasik|mekanik|botanik|katolik|republik|topik|bank|blok|truk|kritik|taktik|unik|akademik)$/;
  function akar(k) { // satu kata tanpa imbuhan akhir
    var S = suku(k), out = '', tulis = false, L = S && S.length; if (!S) return k.split('').map(function (c) { return HK[c] || c; }).join('');
    S.forEach(function (s, i) {
      var akhir = i === L - 1, pen = i === L - 2, awal = !s.o.length, lalu = S[i - 1], jeda = awal && i > 0, buka = !s.c.length, v = s.v, on = s.o[s.o.length - 1]; out += s.o.map(function (c) { return HK[c] || ''; }).join('');
      if (s.d) { out += (i === 0 && awal ? 'ا' : '') + (s.v === 'a' ? (awal && i === 0 ? '' : 'ا') : 'و') + (s.d === 'i' ? 'ي' : 'و'); tulis = true; }
      else if (i === 0 && awal) { out += v === 'a' || v === 'e' ? 'ا' : v === 'i' || v === 'é' ? 'اي' : 'او'; tulis = v !== 'e'; }
      else if (jeda) { if (v === 'a') { out += /[iéuo]/.test(lalu.v) ? 'ا' : 'ءا'; } else if (v === 'e') out += 'ء'; else out += (lalu.v === 'a' || lalu.v === 'e' ? 'ء' : '') + (v === 'i' || v === 'é' ? 'ي' : 'و'); tulis = true; }
      else if (v === 'i' || v === 'é') { out += 'ي'; tulis = true; } else if (v === 'u' || v === 'o') { out += 'و'; tulis = true; } else if (v === 'e') tulis = false;
      else { // a
        if (akhir && buka) { var a = L === 1 ? true : DERLUNG.test(on) ? true : lalu.v === 'a' ? !tulis : lalu.v === 'e' && !tulis ? !/^(k|g)$/.test(on) : !/^(k|g|y)$/.test(on); if (lalu && lalu.v === 'a' && /^(k|g)$/.test(on)) a = false; if (a) out += 'ا'; tulis = a; }
        else if (pen && buka) { out += 'ا'; tulis = true; } else if (buka && S[i + 1] && (!S[i + 1].o.length || (i === L - 3 && /[iéuo]/.test(S[i + 1].v)))) { out += 'ا'; tulis = true; } else if (L === 1 && s.c.length === 1 && s.c[0] !== 'p') { tulis = false; } else tulis = false;
      }
      s.c.forEach(function (c, n) { out += akhir && c === 'k' && n === s.c.length - 1 && !ASING.test(k) ? 'ق' : HK[c] || ''; });
    });
    return out;
  }
  function taling(k) { if (TALING[k]) return TALING[k]; var m = /^(ber|ter|per|mem|men|meng|me|pem|pen|peng|pe|di|se|ke)(.+)$/.exec(k); return m && TALING[m[2]] ? m[1] + TALING[m[2]] : k; }
  function dalam(b) { return MD[b] || akar(taling(b)); } // kata dasar setelah satu akhiran dilepas
  function kata(k) {
    if (MD[k]) return MD[k]; k = taling(k); var m, r, b;
    if ((m = /^(.{3,})(nya|lah|kah|ku|mu)$/.exec(k)) && (suku(m[1]) || []).length >= 2 && !/^(ber|ter|se|pe|me|ke)$/.test(m[1]) && !KATA_UTUH[k]) return kata(m[1]) + { nya: 'ڽ', lah: 'له', kah: 'که', ku: 'کو', mu: 'مو' }[m[2]];
    if ((m = /^(.{3,})kan$/.exec(k)) && (suku(m[1]) || []).length >= 2 && !KATA_UTUH[k]) { r = dalam(m[1]); if (/a$/.test(m[1]) && !/ا$/.test(r)) r += 'ا'; if (/k$/.test(m[1])) r = r.replace(/ق$/, 'ق'); return r + 'کن'; }
    if ((m = /^(.{3,})an$/.exec(k)) && (suku(m[1]) || []).length >= 2 && !KATA_UTUH[k]) { b = m[1]; r = dalam(b); if (/a$/.test(b)) return r.replace(/ا$/, '') + 'اءن'; if (/ai$/.test(b)) return r + 'ن'; if (/au$/.test(b)) return r + 'ن'; if (/i$/.test(b)) return r + 'ن'; if (/[uo]$/.test(b)) return r + 'ان'; return r + 'ن'; }
    if (/ian$/.test(k) && (suku(k) || []).length >= 3) return akar(k.slice(0, -2)) + 'ن';
    return akar(k);
  }
  var KATA_UTUH = {}; 'bulan jalan makan badan ikan hujan teman kanan depan tangan bukan sekolah masalah buku kuku suku saku laku paku baku kaku tamu jamu ilmu semu temu tebu pelan kawan lawan intan hutan utan ujian perempuan durian'.split(' ').forEach(function (x) { KATA_UTUH[x] = 1; });
  A.keMelayu = function (teks) {
    return String(teks).toLowerCase().normalize('NFC').replace(/[èêë]/g, 'é').replace(/\b(di|ke) (?=[a-zé])/g, function (_, p) { return p === 'di' ? '\u0002' : '\u0003'; }).replace(/([a-zé][a-zé'’]*)-([a-zé][a-zé'’]*)/g, function (s, a, b) { return a === b ? kata(a.replace(/['’]/g, '')) + '٢' : kata(a.replace(/['’]/g, '')) + '-' + kata(b.replace(/['’]/g, '')); }).replace(/[a-zé][a-zé'’]*/g, function (k) { k = k.replace(/’/g, "'"); return MD[k] || kata(k.replace(/'/g, '')); }).replace(/\u0002/g, 'د').replace(/\u0003/g, 'ک').replace(/,/g, '،').replace(/\?/g, '؟').replace(/;/g, '؛').replace(/\d/g, function (d) { return String.fromCharCode(0x0660 + +d); });
  };
  A.melayuHuruf = HK;
  // kebalikannya: dicari di daftar kata; kalau tidak ada, dibaca per huruf
  var UMUM = 'membaca menulis berjalan berlari melihat mendengar memasak membeli menjual membuka menutup mengambil memberi menerima membawa bermain bekerja berdoa bernyanyi menyanyi menangis tertawa tersenyum berbicara bertanya menjawab memakai mencuci menyapu membersihkan membantu mencari menemukan menunggu menonton mengajar menggambar memotong menanam menyiram melompat memanjat berenang memancing mengaji berangkat berhenti berkata berada bersama menjadi menyimpan mengirim menyukai mencintai menghormati menolong menyayangi mengikuti melakukan mengerjakan menghitung mengeja memelihara menjaga kebersihan kesehatan pelajaran permainan pekerjaan makanan minuman pakaian bacaan tulisan jawaban pertanyaan perjalanan kehidupan kesenangan keindahan kebaikan kekuatan persahabatan persatuan kerajaan peraturan pendidikan perpustakaan pemandangan pertanian peralatan perahu nelayan petani pedagang pelajar pemuda penduduk sekolah saya kamu kami mereka anak ayah ibu bapak adik kakak abang paman bibi nenek kakek datuk teman kawan guru murid rumah kelas buku pena pensil meja kursi pintu jendela dinding lantai atap dapur kamar halaman kebun sawah ladang hutan gunung sungai laut pantai danau pulau langit bumi matahari bulan bintang awan hujan angin api air tanah batu pasir kayu daun bunga buah pohon akar batang ranting rumput padi jagung pisang mangga kelapa jeruk nanas durian rambutan ikan ayam bebek burung kucing kambing sapi kerbau kuda gajah harimau monyet ular kupu lebah semut nasi roti gula garam kopi teh susu telur sayur sambal kue baju celana sepatu topi tas kain mobil motor sepeda kereta kapal pesawat jalan jembatan pasar toko kantor kota desa kampung negeri negara provinsi besar kecil panjang pendek tinggi rendah baru lama baik buruk cantik indah bersih kotor panas dingin manis asin asam pahit kuat lemah cepat lambat jauh dekat atas bawah dalam luar depan belakang kiri kanan pagi siang petang malam hari tahun kemarin besok sekarang nanti makan minum tidur mandi duduk berdiri datang pulang pergi naik turun terbang masuk keluar beli jual ambil beri baca tulis hitung lihat dengar cium rasa suka senang sedih marah takut malu rajin malas pandai bodoh jujur berani sopan santun ramah bukan belum sudah sedang telah masih hanya sangat sekali lebih paling banyak sedikit semua setiap beberapa satu dua tiga empat lima enam tujuh delapan sembilan sepuluh putih hitam merah hijau biru kuning tepi tengah ujung lagi bola layang kelereng tari lagu gambar cerita hikayat raja putri putra pangeran istana mahkota pedang perang damai bahasa adat budaya tangan kaki mata telinga hidung mulut gigi lidah kepala rambut perut badan jari kuku hati';
  var BALIK = null; function rata(s) { return s.replace(/[\u064b-\u065f\u0670\u0640]/g, '').replace(/[ك]/g, 'ک').replace(/[ݢگ]/g, 'ڬ').replace(/[ىی]/g, 'ي').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ۉ/g, 'و').replace(/ڨ/g, 'ڬ'); }
  A.siapkanMelayu = function (L) { BALIK = {}; Object.keys(MD).concat(UMUM.split(' '), L || [], Object.keys(TALING)).forEach(function (k) { var r = rata(MD[k] || kata(k)); (BALIK[r] = BALIK[r] || []); if (BALIK[r].indexOf(k) < 0 && BALIK[r].length < 6) BALIK[r].push(k); }); };
  var BH = { 'ا': 'a', 'ب': 'b', 'ت': 't', 'ث': 's', 'ج': 'j', 'چ': 'c', 'ح': 'h', 'خ': 'kh', 'د': 'd', 'ذ': 'z', 'ر': 'r', 'ز': 'z', 'س': 's', 'ش': 'sy', 'ص': 's', 'ض': 'd', 'ط': 't', 'ظ': 'z', 'ع': "'", 'غ': 'gh', 'ڠ': 'ng', 'ف': 'f', 'ڤ': 'p', 'ق': 'k', 'ک': 'k', 'ڬ': 'g', 'ل': 'l', 'م': 'm', 'ن': 'n', 'و': 'u', 'ۏ': 'v', 'ه': 'h', 'ي': 'i', 'ڽ': 'ny', 'ء': '' };
  function eja(k) { var o = '', V = 'اوي', i, c = Array.from(k); for (i = 0; i < c.length; i++) { var a = c[i], n = c[i + 1], p = c[i - 1]; if (a === 'ا') { if (i === 0 && n && 'وي'.indexOf(n) >= 0) continue; o += 'a'; } else if (a === 'و' || a === 'ي') { var kon = i === 0 || (p && V.indexOf(p) >= 0 && !(i === 1 && p === 'ا')) ; if (n === 'ا' && !kon) kon = false; o += kon && n ? (a === 'و' ? 'w' : 'y') : (a === 'و' ? 'u' : 'i'); if (kon && n && V.indexOf(n) < 0) o += 'a'; } else { o += BH[a] != null ? BH[a] : a; if (n && V.indexOf(n) < 0 && BH[n] != null && n !== 'ء') o += c.length > 3 && i === 0 ? 'e' : 'a'; } } return o; }
  var AWALAN = [['مم', 'mem', /^[بفڤ]/], ['من', 'men', /^[چجد]/], ['مڠ', 'meng', /^[اهڬ]/], ['م', 'me', /^[لروينم]/], ['بر', 'ber', /./], ['تر', 'ter', /./], ['ڤر', 'per', /./], ['س', 'se', /./]];
  A.dariMelayu = function (teks) {
    if (!BALIK) A.siapkanMelayu([]); return String(teks).replace(/[\u0600-\u06ff\u0750-\u077f]+/g, function (s) {
      if (/^[٠-٩۰-۹]+$/.test(s)) return s.replace(/[٠-٩]/g, function (d) { return d.charCodeAt(0) - 0x660; }).replace(/[۰-۹]/g, function (d) { return d.charCodeAt(0) - 0x6F0; }); var ul = /٢$/.test(s), tb = /[،؟؛]$/.exec(s), k = rata(s.replace(/[٢،؟؛]/g, '')); if (!k) return s.replace('،', ',').replace('؟', '?').replace('؛', ';'); function cari(x) { return BALIK[x] && BALIK[x].slice(0, 3).join('/'); } var r = cari(k), m; if (!r && (m = /^(د|ک)(.{2,})$/.exec(k)) && cari(m[2])) r = (m[1] === 'د' ? 'di ' : 'ke ') + cari(m[2]); if (!r && (m = /^(.{2,})(ڽ|له|که|کو|مو)$/.exec(k)) && cari(m[1])) r = cari(m[1]) + { 'ڽ': 'nya', 'له': 'lah', 'که': 'kah', 'کو': 'ku', 'مو': 'mu' }[m[2]]; if (!r) for (var i = 0; i < AWALAN.length && !r; i++) { var p = AWALAN[i]; if (k.indexOf(p[0]) === 0 && p[2].test(k.slice(p[0].length)) && cari(k.slice(p[0].length))) r = cari(k.slice(p[0].length)).split('/').map(function (x) { return p[1] + x; }).join('/'); } if (!r) r = eja(k); if (ul) r = r + '-' + r; return r + (tb ? { '،': ',', '؟': '?', '؛': ';' }[tb[0]] : '');
    });
  };
  if (!A.register || !A.halamanAksara) return;
  A.halamanAksara('aksara-bali', A.keBali, A.dariBali);
  A.halamanAksara('aksara-lontara', function (t, o) { return A.keLontara(t, { jenis: o.makassar ? 'makassar' : 'bugis', taling: o.taling }); }, A.dariLontara);
  A.halamanAksara('arab-melayu', A.keMelayu, A.dariMelayu, { siap: function (lukis) { A.skrip(['kata-data.js']).then(function () { var K = A.KT, L = []; try { Object.keys(K.j || {}).forEach(function (n) { for (var i = 0; i < K.j[n].length; i += +n) L.push(K.j[n].substr(i, +n)); }); } catch (e) { /* pakai daftar bawaan */ } A.siapkanMelayu(L); lukis(); }, function () { /* pakai daftar bawaan */ }); } });
})(typeof window !== 'undefined' ? window : globalThis);
