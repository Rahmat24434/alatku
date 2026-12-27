/* Alatku: memeriksa kata sandi di daftar kebocoran Pwned Passwords. Yang dikirim hanya 5 huruf pertama sidik SHA-1, tidak pernah kata sandinya. */
(function (w) {
  'use strict';
  var A = w.Alatku = w.Alatku || {}, B = A.SDB = {}, UMUM = '123456 12345678 123456789 password qwerty qwerty123 111111 000000 abc123 iloveyou admin admin123 bismillah sayang sayangku indonesia rahasia doraemon merdeka katasandi 1234567890 654321 123123 anjing persib persija jakarta bandung surabaya garuda allah alhamdulillah kucing cantik ganteng'.split(' ');
  B.kuat = function (s) { // perkiraan kasar: banyak kemungkinan dikurangi pola yang mudah ditebak
    if (!s) return null; var k = 0, c = [], l = s.toLowerCase(), pj = s.length; if (/[a-z]/.test(s)) k += 26; if (/[A-Z]/.test(s)) k += 26; if (/\d/.test(s)) k += 10; if (/[^A-Za-z0-9]/.test(s)) k += 33; var bit = pj * Math.log(k || 1) / Math.LN2;
    if (UMUM.some(function (u) { return l === u; })) { bit = 5; c.push('Termasuk kata sandi yang paling sering dipakai orang.'); } else if (UMUM.some(function (u) { return u.length > 4 && l.indexOf(u) >= 0; })) { bit -= 22; c.push('Berisi kata yang sangat umum.'); } if (/(19|20)\d\d/.test(s)) { bit -= 9; c.push('Berisi angka tahun, yang biasanya tahun lahir.'); } if (/(\d)\1{2,}|(.)\2{2,}/.test(s)) { bit -= 10; c.push('Ada huruf atau angka yang diulang-ulang.'); } if (/(0123|1234|2345|3456|4567|5678|6789|abcd|qwer|asdf|zxcv)/i.test(s)) { bit -= 14; c.push('Ada urutan keyboard atau angka berurutan.'); } if (/^08\d{8,}$/.test(s)) { bit = Math.min(bit, 22); c.push('Bentuknya seperti nomor HP.'); } if (/^\d+$/.test(s)) c.push('Hanya angka. Tambahkan huruf.'); if (pj < 12) c.push('Kurang dari 12 huruf. Makin panjang makin sulit ditebak.');
    bit = Math.max(1, bit); return { bit: bit, t: bit < 35 ? 0 : bit < 50 ? 1 : bit < 66 ? 2 : 3, c: bit < 66 ? c : [] };
  };
  B.sidik = async function (s) { var b = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(s)); return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join('').toUpperCase(); };
  B.cari = function (teks, ekor) { var m = new RegExp('^' + ekor + ':(\\d+)', 'mi').exec(teks); return m ? +m[1] : 0; };
  if (!A.register) return;
  A.register('cek-sandi-bocor', function (root) {
    var h = A.h, q = function (s) { return root.querySelector(s); }, i = q('[data-sandi]'), out = q('[data-keluar]'), msg = q('[data-msg]'), NM = ['Lemah', 'Sedang', 'Kuat', 'Sangat kuat'];
    q('[data-lihat]').addEventListener('change', function () { i.type = this.checked ? 'text' : 'password'; }); function kuat() { var k = B.kuat(i.value), b = q('[data-kuat]'); b.hidden = !k; out.hidden = true; msg.hidden = true; if (!k) return; q('[data-nilai]').textContent = NM[k.t]; q('[data-batang] i').style.width = Math.min(100, Math.round(k.bit / 0.9)) + '%'; q('[data-batang]').dataset.t = k.t; q('[data-sebab]').replaceChildren.apply(q('[data-sebab]'), k.c.map(function (x) { return h('li', { text: x }); })); } i.addEventListener('input', kuat); kuat();
    q('[data-form]').addEventListener('submit', async function (e) {
      e.preventDefault(); var s = i.value, b = q('[data-cek]'); if (!s) { i.focus(); return A.toast('Tulis kata sandinya dulu.'); } A.busy(b, true, 'Memeriksa…'); msg.hidden = true; try {
        var H = await B.sidik(s), r = await fetch('https://api.pwnedpasswords.com/range/' + H.slice(0, 5)); if (!r.ok) throw new Error(r.status); var n = B.cari(await r.text(), H.slice(5)); if (i.value !== s) return; out.hidden = false; out.className = 'sb-h ' + (n ? 'bocor' : 'aman'); q('[data-judul]').textContent = n ? 'Sandi ini pernah bocor ' + A.num(n) + ' kali' : 'Tidak ada di daftar kebocoran'; q('[data-saran]').textContent = n ? 'Jangan dipakai lagi di mana pun. Ganti di semua akun yang memakainya, mulai dari email dan bank.' : 'Belum pernah tercatat di data kebocoran yang dikumpulkan Have I Been Pwned. Tetap pakai sandi yang berbeda untuk setiap akun.'; q('[data-kirim]').textContent = 'Yang dikirim hanya ' + H.slice(0, 5) + ', lima huruf pertama dari sidik kata sandimu.';
      } catch (x) { console.error(x); A.msg(msg, 'Daftar kebocorannya tidak bisa dihubungi. Periksa internetmu, lalu coba lagi.', 'warn'); } finally { A.busy(b, false); }
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
