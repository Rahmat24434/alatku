/* Alatku: memeriksa isi file di perangkat sendiri, tanpa mengunggahnya dan tanpa menjalankannya.
   Bisa membaca APK (izin, tanda tangan, alamat di dalam kode), PDF, Word/Excel bermakro, ZIP, program Windows, dan halaman HTML.
   A.BERKAS.periksa(file, kabar) -> { jenis, tingkat, tanda, fakta, izin, isi, sidik } */
(function (w) {
  'use strict';
  var A = w.Alatku = w.Alatku || {}, B = A.BERKAS = {};
  var L1 = new TextDecoder('latin1'), U8 = new TextDecoder('utf-8'), U16 = new TextDecoder('utf-16le');
  function dv(u) { return new DataView(u.buffer, u.byteOffset, u.byteLength); }
  async function potong(b, a, z) { return new Uint8Array(await b.slice(Math.max(0, a), Math.max(0, z)).arrayBuffer()); }
  async function urai(u, cara, maks) { // buka kompresi, berhenti di maks byte
    var r = new Blob([u]).stream().pipeThrough(new DecompressionStream(cara)).getReader(), l = [], n = 0;
    try { for (;;) { var x = await r.read(); if (x.done) break; l.push(x.value); n += x.value.length; if (n >= maks) { r.cancel().catch(function () {}); break; } } } catch (e) { if (!n) throw e; }
    var o = new Uint8Array(n), p = 0; l.forEach(function (c) { o.set(c, p); p += c.length; }); return o;
  }

  // ---------- ZIP ----------
  B.zip = async function (blob) {
    var ekor = await potong(blob, blob.size - 65600, blob.size), d = dv(ekor), i, z = null;
    for (i = ekor.length - 22; i >= 0; i--) if (d.getUint32(i, true) === 0x06054b50) { z = i; break; }
    if (z == null) return null;
    var uk = d.getUint32(z + 12, true), mulai = d.getUint32(z + 16, true), dasar = 0;
    // file yang diberi awalan (misalnya program pembuka sendiri) menggeser semua alamat
    var akhir = blob.size - ekor.length + z; if (mulai + uk < akhir && mulai !== 0xffffffff) { var t = await potong(blob, mulai, mulai + 4); if (!(t.length === 4 && dv(t).getUint32(0, true) === 0x02014b50)) dasar = akhir - uk - mulai; }
    if (mulai === 0xffffffff) return { isi: [], cd: 0, besar: true };
    var c = await potong(blob, mulai + dasar, mulai + dasar + uk), v = dv(c), p = 0, isi = [];
    while (p + 46 <= c.length && v.getUint32(p, true) === 0x02014b50 && isi.length < 60000) {
      var nn = v.getUint16(p + 28, true), ne = v.getUint16(p + 30, true), nk = v.getUint16(p + 32, true);
      isi.push({ n: U8.decode(c.subarray(p + 46, p + 46 + nn)), bendera: v.getUint16(p + 8, true), cara: v.getUint16(p + 10, true), k: v.getUint32(p + 20, true), u: v.getUint32(p + 24, true), di: v.getUint32(p + 42, true) + dasar }); p += 46 + nn + ne + nk;
    }
    return { isi: isi, cd: mulai + dasar };
  };
  B.isiZip = async function (blob, x, maks) {
    var h = await potong(blob, x.di, x.di + 30), v = dv(h), s = x.di + 30 + v.getUint16(26, true) + v.getUint16(28, true), u = await potong(blob, s, s + x.k); maks = maks || 3e7;
    if (x.cara === 0) return u.subarray(0, maks);
    if (x.cara === 8) return urai(u, 'deflate-raw', maks);
    x.aneh = true; if (x.k === x.u) return u.subarray(0, maks); try { return await urai(u, 'deflate-raw', maks); } catch (e) { return u; }
  };

  // ---------- XML biner Android ----------
  function kolam(u, d, o) {
    var n = d.getUint32(o + 8, true), u8 = !!(d.getUint32(o + 16, true) & 256), s = o + d.getUint32(o + 20, true), h = d.getUint16(o + 2, true), cache = {};
    return { n: n, get: function (i) {
      if (i < 0 || i >= n) return ''; if (cache[i] != null) return cache[i];
      try { var p = s + d.getUint32(o + h + i * 4, true), l; if (u8) { p += u[p] & 128 ? 2 : 1; l = u[p]; if (l & 128) { l = (l & 127) << 8 | u[p + 1]; p++; } p++; return cache[i] = U8.decode(u.subarray(p, p + l)); } l = d.getUint16(p, true); p += 2; if (l & 0x8000) { l = (l & 0x7fff) << 16 | d.getUint16(p, true); p += 2; } return cache[i] = U16.decode(u.subarray(p, p + l * 2)); } catch (e) { return cache[i] = ''; }
    } };
  }
  var ATR = { 0x01010001: 'label', 0x01010003: 'name', 0x01010006: 'permission', 0x0101000f: 'debuggable', 0x0101001c: 'priority', 0x0101020c: 'minSdkVersion', 0x01010270: 'targetSdkVersion', 0x0101021b: 'versionCode', 0x0101021c: 'versionName', 0x01010010: 'exported' };
  B.axml = function (u) {
    var d = dv(u), o = 8, S = null, peta = [], tumpuk = [], hasil = [], jaga = 0;
    if (d.getUint16(0, true) !== 3 && d.getUint16(0, true) !== 0) return null;
    while (o + 8 <= u.length && jaga++ < 200000) {
      var j = d.getUint16(o, true), uk = d.getUint32(o + 4, true); if (uk < 8 || o + uk > u.length + 8) break;
      if (j === 1 && !S) S = kolam(u, d, o);
      else if (j === 0x180) for (var i = o + 8; i + 4 <= o + uk; i += 4) peta.push(d.getUint32(i, true));
      else if (j === 0x102 && S) {
        var b = o + d.getUint16(o + 2, true), na = S.get(d.getInt32(b + 4, true)), mu = b + d.getUint16(b + 8, true), le = d.getUint16(b + 10, true) || 20, ba = d.getUint16(b + 12, true), a = {}, k, q, ix, ty, da, kunci;
        for (k = 0; k < ba; k++) { q = mu + k * le; if (q + 20 > u.length) break; ix = d.getInt32(q + 4, true); ty = u[q + 15]; da = d.getUint32(q + 16, true); kunci = ATR[peta[ix]] || S.get(ix); a[kunci] = ty === 3 ? S.get(da) : ty === 1 ? '@' + da : ty === 18 ? da !== 0 : ty === 16 || ty === 17 ? da | 0 : S.get(d.getInt32(q + 8, true)) || da; }
        var el = { t: na, a: a, anak: [], induk: tumpuk[tumpuk.length - 1] || null }; if (el.induk) el.induk.anak.push(el); tumpuk.push(el); hasil.push(el);
      } else if (j === 0x103) tumpuk.pop();
      o += uk;
    }
    return S && hasil.length ? hasil : null;
  };
  // nama aplikasi yang disimpan sebagai rujukan (@string/...) dicari di resources.arsc
  B.teksSumber = function (u, id) {
    var d = dv(u), o = d.getUint16(2, true), S = null, hasil = {}, tipe = id >>> 16 & 255, ent = id & 65535, jaga = 0;
    function dalam(a, z) {
      while (a + 8 <= z && jaga++ < 100000) {
        var j = d.getUint16(a, true), h = d.getUint16(a + 2, true), uk = d.getUint32(a + 4, true); if (uk < 8) return;
        if (j === 1 && !S) S = kolam(u, d, a); else if (j === 0x200) dalam(a + h, Math.min(z, a + uk));
        else if (j === 0x201 && u[a + 8] === tipe) {
          var fl = u[a + 9], n = d.getUint32(a + 12, true), es = d.getUint32(a + 16, true), lo = String.fromCharCode(u[a + 28], u[a + 29]).replace(/\0/g, ''), of = -1, i;
          if (fl & 1) { for (i = 0; i < n; i++) if (d.getUint16(a + h + i * 4, true) === ent) of = d.getUint16(a + h + i * 4 + 2, true) * 4; } else if (fl & 2) { if (ent < n) { of = d.getUint16(a + h + ent * 2, true); of = of === 0xffff ? -1 : of * 4; } } else if (ent < n) of = d.getInt32(a + h + ent * 4, true);
          if (of >= 0) { var p = a + es + of; if (!(d.getUint16(p + 2, true) & 1) && u[p + 11] === 3 && hasil[lo] == null) hasil[lo] = S.get(d.getUint32(p + 12, true)); }
        }
        a += uk;
      }
    }
    try { dalam(o, u.length); } catch (e) { /* tabelnya rusak */ }
    return hasil['in'] || hasil[''] || hasil.en || hasil[Object.keys(hasil)[0]] || '';
  };

  // ---------- tanda tangan digital ----------
  function der(u, p) { var t = u[p], l = u[p + 1], h = 2; if (l & 128) { var n = l & 127; l = 0; for (var i = 0; i < n; i++) l = l * 256 + u[p + 2 + i]; h = 2 + n; } return { t: t, a: p + h, z: p + h + l }; }
  function namaX(u, a, z) { var o = {}, K = { 3: 'CN', 10: 'O', 11: 'OU', 6: 'C' }; while (a < z) { var s = der(u, a), q = der(u, s.a), oid = der(u, q.a), v = der(u, oid.z); if (oid.z - oid.a === 3 && u[oid.a] === 0x55 && u[oid.a + 1] === 4 && K[u[oid.a + 2]]) o[K[u[oid.a + 2]]] = v.t === 30 ? L1.decode(u.subarray(v.a, v.z)).replace(/\0/g, '') : U8.decode(u.subarray(v.a, v.z)); a = s.z; } return o; }
  function tglX(u, x) { var s = L1.decode(u.subarray(x.a, x.z)); if (x.t === 23) s = (+s.slice(0, 2) < 50 ? '20' : '19') + s; return s.slice(0, 4) + '-' + s.slice(4, 6) + '-' + s.slice(6, 8); }
  B.sertifikat = function (u) { // u: DER X.509
    try { var c = der(u, 0), t = der(u, c.a), p = t.a, x = der(u, p); if (x.t === 0xa0) { p = x.z; x = der(u, p); } p = x.z; p = der(u, p).z; var isu = der(u, p); p = isu.z; var w1 = der(u, p), m1 = der(u, w1.a), m2 = der(u, m1.z); p = w1.z; var sub = der(u, p); return { nama: namaX(u, sub.a, sub.z), mulai: tglX(u, m1), akhir: tglX(u, m2) }; } catch (e) { return null; }
  };
  B.tandaTangan = async function (blob, z) {
    var v1 = z.isi.filter(function (x) { return /^META-INF\/[^/]+\.(RSA|DSA|EC)$/i.test(x.n); })[0], k = null;
    if (z.cd > 32) {
      var e = await potong(blob, z.cd - 24, z.cd);
      if (L1.decode(e.subarray(8)) === 'APK Sig Block 42') {
        var n = dv(e).getUint32(0, true); if (n < 2e7) { var u = await potong(blob, z.cd - n - 8, z.cd), d = dv(u), p = 8; while (p + 12 < u.length - 24) { var l = d.getUint32(p, true), id = d.getUint32(p + 8, true); if (l < 4 || l > u.length) break; if (id === 0x7109871a || id === 0xf05368c0) { try { var q = p + 12 + 4 + 4 + 4, dg = d.getUint32(q, true), cs = q + 4 + dg + 4, cl = d.getUint32(cs, true); k = B.sertifikat(u.subarray(cs + 4, cs + 4 + cl)); } catch (x) { /* bentuk lain */ } if (k) { k.versi = 2; return k; } } p += 8 + l; } }
      }
    }
    if (v1) { var r = await B.isiZip(blob, v1, 2e5), i; for (i = 0; i < r.length - 8 && !k; i++) if (r[i] === 0x30 && r[i + 1] === 0x82 && r[i + 4] === 0x30 && r[i + 5] === 0x82) { var c = B.sertifikat(r.subarray(i)); if (c && Object.keys(c.nama).length && /^(19|20)\d\d-/.test(c.mulai)) k = c; } if (k) k.versi = 1; return k || { nama: {}, versi: 1 }; }
    return null;
  };

  // ---------- izin yang perlu dijelaskan ----------
  B.IZIN = {
    RECEIVE_SMS: [3, 'Membaca SMS yang baru masuk, termasuk kode OTP'], READ_SMS: [3, 'Membaca semua SMS di HP, termasuk kode OTP'], SEND_SMS: [3, 'Mengirim SMS memakai nomormu'], RECEIVE_WAP_PUSH: [2, 'Membaca pesan layanan operator'], RECEIVE_MMS: [2, 'Membaca MMS yang masuk'],
    BIND_ACCESSIBILITY_SERVICE: [3, 'Membaca isi layar dan menekan tombol sendiri'], BIND_NOTIFICATION_LISTENER_SERVICE: [3, 'Membaca semua notifikasi, termasuk kode OTP dan pesan'], BIND_DEVICE_ADMIN: [2, 'Menjadi pengelola perangkat, sehingga sulit dihapus'], BIND_VPN_SERVICE: [1, 'Mengatur lalu lintas internet HP (VPN)'], BIND_INPUT_METHOD: [2, 'Menjadi papan ketik, sehingga bisa mencatat ketikan'],
    REQUEST_INSTALL_PACKAGES: [2, 'Memasang aplikasi lain'], INSTALL_PACKAGES: [2, 'Memasang aplikasi lain'], DELETE_PACKAGES: [2, 'Menghapus aplikasi lain'], REQUEST_DELETE_PACKAGES: [1, 'Meminta menghapus aplikasi lain'], QUERY_ALL_PACKAGES: [1, 'Melihat semua aplikasi yang terpasang'],
    SYSTEM_ALERT_WINDOW: [2, 'Menampilkan layar di atas aplikasi lain'], RECORD_AUDIO: [2, 'Merekam suara'], CAMERA: [1, 'Memakai kamera'], READ_CONTACTS: [2, 'Membaca daftar kontak'], WRITE_CONTACTS: [1, 'Mengubah daftar kontak'], GET_ACCOUNTS: [1, 'Melihat akun yang ada di HP'], READ_CALL_LOG: [2, 'Membaca riwayat telepon'], WRITE_CALL_LOG: [1, 'Mengubah riwayat telepon'], PROCESS_OUTGOING_CALLS: [2, 'Mengetahui nomor yang ditelepon'], CALL_PHONE: [2, 'Menelepon sendiri'], ANSWER_PHONE_CALLS: [2, 'Menjawab telepon sendiri'], READ_PHONE_STATE: [1, 'Membaca keadaan telepon dan operator'], READ_PHONE_NUMBERS: [2, 'Membaca nomor HP-mu'],
    ACCESS_FINE_LOCATION: [1, 'Mengetahui lokasi yang tepat'], ACCESS_COARSE_LOCATION: [1, 'Mengetahui lokasi perkiraan'], ACCESS_BACKGROUND_LOCATION: [2, 'Mengetahui lokasi walaupun aplikasinya ditutup'], READ_EXTERNAL_STORAGE: [1, 'Membaca file di HP'], WRITE_EXTERNAL_STORAGE: [1, 'Mengubah file di HP'], MANAGE_EXTERNAL_STORAGE: [2, 'Membaca dan mengubah semua file di HP'], READ_MEDIA_IMAGES: [1, 'Membaca foto'], READ_MEDIA_VIDEO: [1, 'Membaca video'], WRITE_SETTINGS: [1, 'Mengubah pengaturan HP'],
    RECEIVE_BOOT_COMPLETED: [0, 'Berjalan sendiri setiap HP dinyalakan'], FOREGROUND_SERVICE: [0, 'Berjalan terus di latar belakang'], REQUEST_IGNORE_BATTERY_OPTIMIZATIONS: [1, 'Minta tidak dihentikan penghemat baterai'], DISABLE_KEYGUARD: [2, 'Membuka kunci layar'], INTERNET: [0, 'Memakai internet'], ACCESS_NETWORK_STATE: [0, 'Mengetahui keadaan jaringan'], ACCESS_WIFI_STATE: [0, 'Mengetahui keadaan WiFi'], WAKE_LOCK: [0, 'Menjaga HP tetap menyala'], VIBRATE: [0, 'Menggetarkan HP'], POST_NOTIFICATIONS: [0, 'Menampilkan notifikasi'], NFC: [1, 'Memakai NFC'], BLUETOOTH_CONNECT: [0, 'Memakai Bluetooth'], USE_BIOMETRIC: [0, 'Memakai sidik jari atau wajah']
  };
  var UMPAN = /undangan|nikah|wedding|khitan|aqiqah|resepsi|\bresi\b|paket|kurir|ekspedisi|tilang|e-?tle|surat|tagihan|invoice|bpjs|pajak|coretax|\bspt\b|bansos|\bblt\b|\bpkh\b|foto|photo|gambar|pemilu|\bkpu\b|\bpps\b|lowongan|hadiah|undian|kupon|qurban|kurban|dokumen|document|laporan|bukti|transfer|struk|cek ?hp|video ?call|\bpdf\b/i;
  var BANK = /\b(bri|brimo|bca|mandiri|livin|bni|wondr|btn|bsi|byond|danamon|permata|cimb|seabank|dana|ovo|gopay|gojek|linkaja|shopee|shopeepay|tokopedia|telkomsel|pln|mypertamina|jkn|bpjs|djp|whatsapp|wa)\b/i;
  B.umpan = function (n) { return UMPAN.test(String(n).replace(/[_\-.+]+/g, ' ')); };

  // ---------- APK ----------
  var UMUM = /(^|\.)(android\.com|google\.com|googleapis\.com|gstatic\.com|googlesyndication\.com|googletagmanager\.com|google-analytics\.com|app-measurement\.com|doubleclick\.net|googleadservices\.com|crashlytics\.com|firebase\.com|firebaseio\.com|w3\.org|apache\.org|xmlpull\.org|github\.com|github\.io|githubusercontent\.com|mozilla\.org|jquery\.com|jetbrains\.com|kotlinlang\.org|youtube\.com|youtu\.be|example\.com|example\.org|oracle\.com|java\.com|ietf\.org|adobe\.com|purl\.org|xml\.org|json-schema\.org|schema\.org|slf4j\.org|bouncycastle\.org|facebook\.com|fb\.com|goo\.gl|g\.co|dartlang\.org|flutter\.dev|reactjs\.org|reactnative\.dev|microsoft\.com|openxmlformats\.org|apple\.com|webkit\.org|chromium\.org|gmail\.com|android\.google\.cn|localhost)$/i;
  B.kode = function (s, o) { // s: teks latin1 satu berkas dex
    var m, r = /https?:\/\/([a-z0-9-]+(?:\.[a-z0-9-]+)+)(?::\d+)?(\/[\w./?=&%-]{0,60})?/gi; while ((m = r.exec(s)) && Object.keys(o.alamat).length < 400) { var h = m[1].toLowerCase(); if (!UMUM.test(h) && /\.[a-z]{2,}$|^\d+(\.\d+){3}$/.test(h)) o.alamat[h] = 1; }
    if (/api\.telegram\.org/.test(s)) o.telegram = 1; if (/\bbot\d{8,11}:[\w-]{30,}/.test(s) || /\d{8,11}:AA[\w-]{33}/.test(s)) o.telegram = 2;
    if (/createFromPdu|getDisplayMessageBody|SMS_RECEIVED/.test(s)) o.sms = 1; if (/Ldalvik\/system\/(DexClassLoader|InMemoryDexClassLoader);/.test(s)) o.muat = 1; if (/performGlobalAction|dispatchGesture/.test(s)) o.gerak = 1; if (/setComponentEnabledSetting/.test(s)) o.sembunyi = 1;
  };
  async function apk(blob, z, nama, H, kabar) {
    var t = H.tanda, m = z.isi.filter(function (x) { return x.n === 'AndroidManifest.xml'; })[0], X = null, rusak = false, izin = {}, komp = {}, el;
    kabar('Membaca izin aplikasi…'); try { X = B.axml(await B.isiZip(blob, m, 8e6)); } catch (e) { rusak = true; } if (m.aneh || m.bendera & 1) rusak = true;
    var man = X && X[0] || { a: {}, anak: [] }, app = X && X.filter(function (x) { return x.t === 'application'; })[0], sdk = X && X.filter(function (x) { return x.t === 'uses-sdk'; })[0], label = app ? app.a.label : '';
    if (typeof label === 'string' && label[0] === '@') { var ar = z.isi.filter(function (x) { return x.n === 'resources.arsc'; })[0]; try { label = ar ? B.teksSumber(await B.isiZip(blob, ar, 6e7), +label.slice(1)) : ''; } catch (e) { label = ''; } }
    H.apk = { nama: String(label || ''), paket: String(man.a.package || ''), versi: String(man.a.versionName || ''), target: sdk ? +sdk.a.targetSdkVersion || 0 : 0, min: sdk ? +sdk.a.minSdkVersion || 0 : 0 };
    if (X) X.forEach(function (x) { if (/^uses-permission/.test(x.t)) izin[String(x.a.name || '').replace(/^.*\./, '')] = 1; if (/^(service|receiver|activity)$/.test(x.t) && x.a.permission) { var p = String(x.a.permission).replace(/^.*\./, ''); if (/^BIND_/.test(p)) izin[p] = 1; } if (x.t === 'action') { var a = String(x.a.name || ''); komp[a] = 1; if (a === 'android.accessibilityservice.AccessibilityService') izin.BIND_ACCESSIBILITY_SERVICE = 1; if (a === 'android.app.action.DEVICE_ADMIN_ENABLED') izin.BIND_DEVICE_ADMIN = 1; if (a === 'android.service.notification.NotificationListenerService') izin.BIND_NOTIFICATION_LISTENER_SERVICE = 1; } if (x.t === 'category' && x.a.name === 'android.intent.category.LAUNCHER') komp.ikon = 1; });
    H.izin = Object.keys(izin).filter(Boolean).map(function (k) { var i = B.IZIN[k]; return { k: k, b: i ? i[0] : 0, t: i ? i[1] : '' }; }).sort(function (a, b) { return b.b - a.b || (b.t ? 1 : 0) - (a.t ? 1 : 0) || (a.k < b.k ? -1 : 1); });
    kabar('Membaca kode program…'); var o = { alamat: {} }, sisa = 9e7, dx = z.isi.filter(function (x) { return /^classes\d*\.dex$/.test(x.n) || /^assets\/.*\.(js|html|dex|json|bundle)$/i.test(x.n); }); for (var i = 0; i < dx.length && sisa > 0; i++) try { var u = await B.isiZip(blob, dx[i], Math.min(sisa, 3e7)); sisa -= u.length; B.kode(L1.decode(u), o); } catch (e) { /* lewati */ }
    H.alamat = Object.keys(o.alamat).sort(); var dalam = z.isi.filter(function (x) { return /\.(apk|dex)$/i.test(x.n) && !/^classes\d*\.dex$/.test(x.n); });
    try { H.ttd = await B.tandaTangan(blob, z); } catch (e) { H.ttd = null; }
    var kecil = blob.size < 15e6, uji = H.ttd && /android debug/i.test(H.ttd.nama.CN || ''), lb = H.apk.nama, tipu = B.umpan(nama.replace(/\.apk$/i, '')) || B.umpan(lb), curi = izin.RECEIVE_SMS || izin.READ_SMS, kuat = kecil || tipu || uji || o.telegram;
    if (tipu) t.push([3, 'Namanya seperti dokumen, padahal ini aplikasi', 'Undangan, resi, surat tilang, foto, dan tagihan tidak pernah berbentuk aplikasi. Ini cara yang paling sering dipakai untuk menipu lewat WhatsApp.', 1]);
    if (rusak || !X) t.push([3, 'File sengaja dibuat sulit dibaca', 'Susunan di dalamnya tidak wajar. Aplikasi resmi tidak perlu menyembunyikan daftar izinnya.', 1]);
    if (curi) t.push([kuat ? 3 : 2, 'Bisa membaca SMS, termasuk kode OTP', 'Wajar untuk aplikasi SMS atau telepon. Untuk aplikasi lain, izin ini bisa dipakai membobol rekening dan akun.', uji ? 1 : 0]);
    if (o.telegram && (curi || kecil)) t.push([3, 'Ada pengirim data ke bot Telegram', 'Pencuri SMS sering meneruskan isi SMS korban ke bot Telegram milik mereka.', curi ? 1 : 0]);
    if (izin.BIND_ACCESSIBILITY_SERVICE) t.push([kuat ? 3 : 2, 'Minta kendali aksesibilitas', 'Dengan izin ini aplikasi bisa membaca isi layar dan menekan tombol sendiri, termasuk di aplikasi bank.']);
    if (izin.BIND_NOTIFICATION_LISTENER_SERVICE) t.push([kuat ? 3 : 2, 'Bisa membaca semua notifikasi', 'Kode OTP dan pesan yang muncul di notifikasi ikut terbaca.']);
    if (izin.SEND_SMS && !curi) t.push([2, 'Bisa mengirim SMS sendiri', 'Bisa menghabiskan pulsa atau menyebarkan pesan memakai nomormu.']);
    if (izin.REQUEST_INSTALL_PACKAGES || izin.INSTALL_PACKAGES || dalam.length && kecil) t.push([2, 'Bisa memasang aplikasi lain', dalam.length ? 'Di dalamnya juga ada aplikasi lain yang disisipkan.' : 'Aplikasi berbahaya sering memasang bagian aslinya belakangan.']);
    if (izin.SYSTEM_ALERT_WINDOW) t.push([2, 'Bisa menutupi layar aplikasi lain', 'Bisa dipakai menampilkan halaman masuk palsu di atas aplikasi bank.']);
    if (izin.BIND_DEVICE_ADMIN) t.push([2, 'Minta menjadi pengelola perangkat', 'Aplikasi seperti ini sulit dihapus dan bisa mengunci HP.']);
    if (uji) t.push([2, 'Tanda tangannya hanya untuk uji coba', 'Ditandatangani dengan kunci “Android Debug”. Aplikasi yang diterbitkan resmi tidak memakainya.']);
    if (!H.ttd && X) t.push([2, 'Tidak ditemukan tanda tangan pembuatnya', 'Aplikasi Android yang utuh selalu ditandatangani.']);
    if (H.apk.target && H.apk.target < 23) t.push([2, 'Dibuat untuk Android lama', 'Dengan cara ini semua izin langsung diberikan saat dipasang, tanpa ditanyakan satu per satu.']);
    if (X && !komp.ikon) t.push([2, 'Tidak memunculkan ikon setelah dipasang', 'Pemilik HP jadi tidak sadar aplikasinya ada.']); else if (o.sembunyi && kuat && curi) t.push([2, 'Bisa menyembunyikan ikonnya sendiri', 'Ikonnya bisa hilang setelah dibuka pertama kali.']);
    if (o.muat && kecil) t.push([1, 'Memuat kode tambahan saat berjalan', 'Isi sebenarnya bisa berubah setelah dipasang.']);
    if (BANK.test(lb) && !tipu) t.push([2, 'Memakai nama layanan terkenal', 'Pasang aplikasi bank, dompet digital, dan layanan lain hanya dari Play Store, jangan dari file kiriman.']);
    if (!t.length) t.push([1, 'File aplikasi dari luar Play Store', 'Tidak ada tanda bahaya yang terlihat, tetapi Play Store tetap tempat yang paling aman untuk memasang aplikasi.']);
  }

  // ---------- PDF, Office, program, halaman ----------
  async function pdf(blob, H) {
    var u = await potong(blob, 0, Math.min(blob.size, 6e7)), s = L1.decode(u), t = H.tanda, tb = [s], r = /<<([^>]|>(?!>)){0,600}\/ObjStm([^>]|>(?!>)){0,600}>>\s*stream\r?\n/g, m, n = 0; while ((m = r.exec(s)) && n++ < 250) { var a = m.index + m[0].length, z = s.indexOf('endstream', a); if (z > 0) try { tb.push(L1.decode(await urai(u.subarray(a, z), 'deflate', 4e6))); } catch (e) { /* disandikan */ } }
    var g = tb.join('\n').replace(/#([0-9a-f]{2})/gi, function (x, h) { var c = String.fromCharCode(parseInt(h, 16)); return /[A-Za-z]/.test(c) ? c : x; }), li = {}; r = /\/URI\s*\(((?:https?:\/\/)[^)\s]{4,400})\)/g; while ((m = r.exec(g))) { try { li[new URL(m[1]).hostname] = 1; } catch (e) { /* rusak */ } } H.alamat = Object.keys(li).slice(0, 60);
    if (/\/Launch\b/.test(g)) t.push([3, 'Bisa menjalankan program', 'PDF ini punya perintah untuk membuka program lain. Dokumen biasa tidak memerlukannya.', 1]);
    if (/\/(JavaScript|JS)\b/.test(g)) t.push([2, 'Berisi skrip', 'Beberapa formulir memang memakainya. Kalau pengirimnya tidak dikenal, jangan izinkan apa pun yang diminta saat dibuka.']);
    if (/\/EmbeddedFile\b/.test(g)) t.push([/\.(exe|js|vbs|bat|cmd|scr|apk|jar|lnk|docm|xlsm)\b/i.test(g) ? 3 : 1, 'Ada file lain di dalamnya', 'Jangan membuka lampiran di dalam PDF kalau tidak tahu isinya.']);
    if (/\/Encrypt\b/.test(s)) t.push([1, 'Dikunci kata sandi', 'Isinya hanya terbaca sebagian, jadi pemeriksaan ini tidak lengkap.']);
  }
  async function kantor(blob, z, H) {
    var t = H.tanda, v = z.isi.filter(function (x) { return /vbaProject\.bin$/i.test(x.n); })[0], ole = z.isi.filter(function (x) { return /\/(embeddings|activeX)\//i.test(x.n) && /\.bin$/i.test(x.n); }), li = {}, rl = z.isi.filter(function (x) { return /\.rels$/.test(x.n); }), i;
    if (v) { var s = L1.decode(await B.isiZip(blob, v, 2e7)), jalan = /Auto_?Open|Document_?Open|Workbook_?Open|AutoExec/i.test(s), jahat = /powershell|WScript|URLDownload|cmd(\.exe)? ?\/c|Shell\b|ADODB|MSXML2/i.test(s); t.push([jalan && jahat ? 3 : 2, jalan && jahat ? 'Makronya berjalan sendiri dan memanggil program lain' : 'Berisi makro', 'Makro adalah program kecil di dalam dokumen. Jangan menekan “Aktifkan Konten” kalau pengirimnya tidak dikenal.', jalan && jahat ? 1 : 0]); }
    for (i = 0; i < rl.length && i < 80; i++) { var r = U8.decode(await B.isiZip(blob, rl[i], 5e5)), q = /<Relationship\b[^>]*>/g, m; while ((m = q.exec(r))) { var tg = (/Target="([^"]+)"/.exec(m[0]) || [])[1] || '', lu = /TargetMode="External"/.test(m[0]); if (lu && /^https?:/i.test(tg)) try { li[new URL(tg.replace(/&amp;/g, '&')).hostname] = 1; } catch (e) { /* rusak */ } if (lu && /attachedTemplate|\/oleObject|\/frame"/.test(m[0]) && /^(https?:|\\\\|file:)/i.test(tg)) t.push([3, 'Mengambil isi dari luar saat dibuka', 'Dokumen ini memuat templat atau objek dari alamat lain begitu dibuka. Cara ini sering dipakai menyusupkan program.', 1]); } }
    if (ole.length) t.push([2, 'Ada objek lain yang disisipkan', 'Jangan mengeklik dua kali ikon di dalam dokumen kalau tidak tahu isinya.']); H.alamat = Object.keys(li).slice(0, 60);
  }
  function program(u, H, nama) {
    var d = dv(u), p = d.getUint32(60, true), t = H.tanda, ttd = false, up = false; try { var op = p + 24, ajaib = d.getUint16(op, true), dir = op + (ajaib === 0x20b ? 112 : 96); ttd = d.getUint32(dir + 4 * 8 + 4, true) > 0; up = /UPX[01!]/.test(L1.decode(u.subarray(0, 2048))); } catch (e) { /* terpotong */ }
    if (B.umpan(nama.replace(/\.\w+$/, ''))) t.push([3, 'Namanya seperti dokumen, padahal program Windows', 'Surat, foto, dan tagihan tidak pernah berbentuk program.', 1]); else t.push([2, 'Ini program Windows', 'Jalankan hanya kalau kamu mengunduhnya sendiri dari situs pembuatnya.']);
    if (!ttd) t.push([2, 'Tidak ada tanda tangan pembuatnya', 'Program dari perusahaan resmi biasanya ditandatangani secara digital.']); if (up) t.push([1, 'Isinya dipadatkan', 'Beberapa program biasa melakukannya, tetapi virus juga sering memakainya.']);
  }
  function halaman(s, H) {
    var t = H.tanda, li = {}, m, r = /(?:action|href|src)\s*=\s*["'](https?:\/\/[^"'\s]+)/gi; while ((m = r.exec(s))) try { li[new URL(m[1]).hostname] = 1; } catch (e) { /* rusak */ } H.alamat = Object.keys(li).slice(0, 60);
    if (/type\s*=\s*["']?password/i.test(s)) t.push([3, 'Halaman ini meminta kata sandi', 'Halaman masuk yang dikirim sebagai file hampir selalu palsu. Buka situsnya langsung dengan mengetik alamatnya.', 1]); else if (/eval\(|unescape\(|atob\(|document\.write\(/i.test(s)) t.push([2, 'Isinya disamarkan', 'Kodenya sengaja dibuat sulit dibaca.']); else t.push([1, 'Halaman web', 'Kalau dikirim orang yang tidak dikenal, lebih aman tidak dibuka.']);
  }

  // ---------- mengenali jenis ----------
  var EKS = { apk: 'apk', pdf: 'pdf', docx: 'office', xlsx: 'office', pptx: 'office', docm: 'office', xlsm: 'office', pptm: 'office', dotm: 'office', doc: 'ole', xls: 'ole', ppt: 'ole', zip: 'zip', jpg: 'gambar', jpeg: 'gambar', png: 'gambar', gif: 'gambar', webp: 'gambar', bmp: 'gambar', heic: 'gambar', mp4: 'media', mov: 'media', mkv: 'media', avi: 'media', mp3: 'media', wav: 'media', m4a: 'media', ogg: 'media', '3gp': 'media', exe: 'exe', dll: 'exe', scr: 'exe', rar: 'arsip', '7z': 'arsip', gz: 'arsip', html: 'html', htm: 'html', txt: 'teks', csv: 'teks' };
  var SKRIP = /\.(js|jse|vbs|vbe|wsf|wsh|hta|bat|cmd|ps1|psm1|lnk|scr|pif|com|reg|jar|msi|msix|appx|gadget|cpl|sh|py|url|iqy|scf)$/i, BERBAHAYA = /\.(apk|exe|scr|js|jse|vbs|vbe|wsf|hta|bat|cmd|ps1|lnk|pif|com|jar|msi|reg|cpl|docm|xlsm|iso|img|vhdx?)$/i;
  B.NAMA = { apk: 'Aplikasi Android (APK)', apks: 'Paket aplikasi Android', pdf: 'Dokumen PDF', office: 'Dokumen Word, Excel, atau PowerPoint', ole: 'Dokumen Office lama', msi: 'Pemasang program Windows', zip: 'Arsip ZIP', arsip: 'Arsip RAR atau 7z', exe: 'Program Windows', elf: 'Program Linux atau Android', gambar: 'Gambar', media: 'Video atau suara', html: 'Halaman web', skrip: 'Skrip', pintasan: 'Pintasan Windows', cakram: 'Gambar cakram (ISO)', teks: 'Teks', lain: 'Tidak dikenali' };
  B.kenali = function (u, nama) {
    var s = L1.decode(u.subarray(0, 1024)), h = s.slice(0, 4);
    if (h === 'PK\x03\x04' || h === 'PK\x05\x06') return 'zip'; if (/%PDF-/.test(s)) return 'pdf'; if (s.slice(0, 2) === 'MZ') return 'exe'; if (h === '\x7fELF') return 'elf'; if (h === '\xd0\xcf\x11\xe0') return /\.msi$/i.test(nama) ? 'msi' : 'ole'; if (/^Rar!|^7z\xbc\xaf|^\x1f\x8b/.test(s)) return 'arsip'; if (/^L\0\0\0\x01\x14\x02\0/.test(s)) return 'pintasan';
    if (/^\xff\xd8\xff|^\x89PNG|^GIF8|^BM|^II\*\0|^MM\0\*/.test(s) || /^RIFF....WEBP/.test(s) || /^....ftyp(hei|mif1|avif)/.test(s)) return 'gambar'; if (/^....ftyp|^ID3|^OggS|^fLaC|^\xff[\xfb\xf3\xf2\xfa]|^\x1aE\xdf\xa3|^#!AMR/.test(s) || /^RIFF....(WAVE|AVI )/.test(s)) return 'media';
    if (/<!doctype html|<html|<script|<body|<head/i.test(s) && !SKRIP.test(nama)) return 'html'; if (SKRIP.test(nama)) return 'skrip'; if (!/[\0-\x08\x0e-\x1a]/.test(s)) return 'teks'; if (/\.(iso|img)$/i.test(nama)) return 'cakram'; return 'lain';
  };
  B.sidik = async function (blob) { if (blob.size > 6e8) return ''; var h = await crypto.subtle.digest('SHA-256', await blob.arrayBuffer()); return Array.prototype.map.call(new Uint8Array(h), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); };
  B.periksa = async function (f, kabar) {
    kabar = kabar || function () {}; var nama = f.name || 'tanpa nama', H = { nama: nama, ukuran: f.size, tanda: [], izin: [], alamat: [], isi: [] }, t = H.tanda, kep = await potong(f, 0, 70000), j = B.kenali(kep, nama), eks = (/\.([a-z0-9]{1,5})\s*$/i.exec(nama) || [])[1] || '', z = null; eks = eks.toLowerCase();
    if (/[\u202a-\u202e\u2066-\u2069]/.test(nama)) t.push([3, 'Nama filenya dibalik supaya menipu', 'Ada tanda tersembunyi di namanya, sehingga akhiran aslinya tidak terlihat.', 1]);
    if (/\.(pdf|jpe?g|png|docx?|xlsx?|mp4|txt|gif|zip)[\s_.-]*\.(apk|exe|scr|js|vbs|bat|cmd|lnk|hta|pif|com|msi|jar|html?)\s*$/i.test(nama)) t.push([3, 'Akhiran namanya dobel', 'Terlihat seperti ' + (/\.(\w+)[\s_.-]*\.\w+\s*$/.exec(nama) || [0, ''])[1].toUpperCase() + ', padahal sebenarnya ' + eks.toUpperCase() + '.', 1]);
    if (j === 'zip') { z = await B.zip(f); if (z) { var N = {}; z.isi.forEach(function (x) { N[x.n] = 1; }); if (N['AndroidManifest.xml']) j = 'apk'; else if (N['[Content_Types].xml']) j = 'office'; else if (z.isi.some(function (x) { return /\.apk$/i.test(x.n); }) && (N['toc.pb'] || N['manifest.json'] || N['info.json'] || /\.(apks|xapk|apkm)$/i.test(nama))) j = 'apks'; else if (N['META-INF/MANIFEST.MF'] && z.isi.some(function (x) { return /\.class$/.test(x.n); })) j = 'skrip'; } }
    H.jenis = j; H.jenisNama = B.NAMA[j] || B.NAMA.lain;
    var mau = EKS[eks], beda = mau && mau !== j && !(mau === 'zip' && /office|apks|skrip/.test(j)) && !(mau === 'ole' && /office|html|teks/.test(j)) && !(mau === 'office' && j === 'ole') && j !== 'lain' && !(mau === 'teks' && j === 'html') && !(mau === 'html' && j === 'teks') && !(mau === 'media' && j === 'gambar') && !(mau === 'gambar' && j === 'media');
    if (beda) t.push([/apk|apks|exe|elf|skrip|pintasan|html|msi/.test(j) ? 3 : 1, 'Isinya tidak sama dengan namanya', 'Namanya berakhiran .' + eks + ', tetapi isinya ' + H.jenisNama + '.', /apk|apks|exe|elf|skrip|pintasan|html|msi/.test(j) ? 1 : 0]);
    if (j === 'apk') await apk(f, z, nama, H, kabar);
    else if (j === 'pdf') { kabar('Membaca isi PDF…'); await pdf(f, H); }
    else if (j === 'office' && z) { kabar('Membaca isi dokumen…'); await kantor(f, z, H); }
    else if (j === 'ole') { var s = L1.decode(await potong(f, 0, 4e7)); if (/V\0B\0A\0|_\0V\0B\0A\0_\0P\0R\0O\0J/.test(s)) t.push([/Auto_?Open|Document_?Open|Workbook_?Open/i.test(s) && /powershell|WScript|URLDownload|Shell\b/i.test(s) ? 3 : 2, 'Berisi makro', 'Makro adalah program kecil di dalam dokumen. Jangan menekan “Aktifkan Konten” kalau pengirimnya tidak dikenal.']); }
    else if (j === 'exe') program(kep, H, nama);
    else if (j === 'msi') t.push([2, 'Ini pemasang program Windows', 'Jalankan hanya kalau kamu mengunduhnya sendiri dari situs pembuatnya.']);
    else if (j === 'elf') t.push([2, 'Ini program', 'Jalankan hanya kalau kamu tahu asalnya.']);
    else if (j === 'apks') t.push([2, 'Paket aplikasi dari luar Play Store', 'File seperti ini tidak bisa dipasang langsung. Kalau diminta memasang aplikasi pembuka khusus, lebih baik berhenti.']);
    else if (j === 'html') halaman(U8.decode(await potong(f, 0, 5e6)), H);
    else if (j === 'skrip') t.push([3, 'Ini skrip yang bisa menjalankan perintah', 'Orang biasa hampir tidak pernah perlu menerima file seperti ini. Jangan dibuka.', 1]);
    else if (j === 'pintasan') t.push([3, 'Pintasan yang bisa menjalankan perintah', 'File .lnk kiriman orang sering dipakai menyusupkan program. Jangan dibuka.', 1]);
    else if (j === 'cakram') t.push([2, 'Gambar cakram', 'Program berbahaya sering disembunyikan di dalam ISO supaya lolos dari pemeriksaan Windows.']);
    else if (j === 'arsip') t.push([1, 'Arsip belum dibuka', 'Isi RAR dan 7z tidak ikut diperiksa di sini. Keluarkan dulu isinya, jangan dibuka, lalu periksa satu per satu.']);
    if (z && (j === 'zip' || j === 'apks')) { H.isi = z.isi.filter(function (x) { return !/\/$/.test(x.n); }); var ba = H.isi.filter(function (x) { return BERBAHAYA.test(x.n); }), ku = H.isi.some(function (x) { return x.bendera & 1; }); if (ba.length && j === 'zip') t.push([ba.some(function (x) { return !/\.(docm|xlsm)$/i.test(x.n); }) ? 3 : 2, 'Di dalamnya ada program', ba.slice(0, 4).map(function (x) { return x.n.split('/').pop(); }).join(', ') + (ba.length > 4 ? ', dan ' + (ba.length - 4) + ' lagi' : '') + '. Jangan dibuka.', ba.some(function (x) { return B.umpan(x.n.split('/').pop().replace(/\.\w+$/, '')) && !/\.(docm|xlsm)$/i.test(x.n); }) ? 1 : 0]); if (ku) t.push([1, 'Dikunci kata sandi', 'Arsip yang dikunci tidak bisa diperiksa antivirus. Curigai kalau kata sandinya ditulis di pesan yang sama.']); }
    if (/gambar|media/.test(j) && f.size > 2000) { var e2 = await potong(f, f.size - 65600, f.size), s2 = L1.decode(e2); if (/PK\x05\x06/.test(s2) && !beda) t.push([2, 'Ada arsip yang ditempelkan di ujung file', 'Gambar biasa tidak menyimpan arsip di dalamnya.']); }
    kabar('Menghitung sidik file…'); try { H.sidik = await B.sidik(f); } catch (e) { H.sidik = ''; }
    t.sort(function (a, b) { return b[0] - a[0]; }); H.tingkat = t.reduce(function (n, x) { return Math.max(n, x[0]); }, 0); H.putusan = t.some(function (x) { return x[3]; }) ? 'jangan' : H.tingkat === 3 ? 'tinggi' : H.tingkat === 2 ? 'hati' : 'aman'; return H;
  };
})(typeof window !== 'undefined' ? window : globalThis);
