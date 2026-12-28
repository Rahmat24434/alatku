/* Alatku: memadatkan data ke dalam tautan, membagikannya, dan membuat acara kalender. */
(function (w) {
  'use strict';
  var A = w.Alatku = w.Alatku || {}, D = A.PADAT = {}, MAKS = 1500000;
  function b64(u) { var s = ''; for (var i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function dari(t) { return Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), function (c) { return c.charCodeAt(0); }); }
  D.b64 = b64; D.dari = dari;
  D.tulis = async function (o) { var b = new TextEncoder().encode(JSON.stringify(o)); if (!w.CompressionStream) return 'p' + b64(b); var r = new Response(new Blob([b]).stream().pipeThrough(new CompressionStream('deflate-raw'))); return 'z' + b64(new Uint8Array(await r.arrayBuffer())); };
  D.baca = async function (t) {
    t = String(t || ''); var u = dari(t.slice(1)); if (t[0] === 'p') return JSON.parse(new TextDecoder().decode(u)); if (t[0] !== 'z') throw new Error('Tautannya tidak lengkap.');
    if (!w.DecompressionStream) throw new Error('Browser ini terlalu lama. Perbarui browsernya, lalu buka lagi tautannya.');
    var r = new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(), l = [], n = 0;
    for (;;) { var x = await r.read(); if (x.done) break; n += x.value.length; if (n > MAKS) { r.cancel(); throw new Error('Isi tautannya terlalu besar.'); } l.push(x.value); }
    return JSON.parse(await new Blob(l).text());
  };
  D.sidik = async function (s) { var b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return b64(new Uint8Array(b)).slice(0, 8); };
  D.hp = function () { return /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent); };
  // kirim teks: menu bagikan di HP, WhatsApp Web di laptop, salin kalau terlalu panjang
  D.kirim = async function (teks) { if (navigator.share && D.hp()) { try { await navigator.share({ text: teks }); return true; } catch (e) { if (e.name === 'AbortError') return false; } } var u = 'https://wa.me/?text=' + encodeURIComponent(teks); if (u.length < 7000) { w.open(u, '_blank', 'noopener'); return true; } await A.copy(teks); A.toast('Tautannya panjang, jadi sudah disalin. Tempel di WhatsApp.'); return true; };
  // acara kalender dengan jam: {judul, mulai, selesai, ket}
  function z(d) { return d.toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z'; } function es(s) { return String(s || '').replace(/([,;\\])/g, '\\$1').replace(/\r?\n/g, '\\n'); }
  D.ics = function (a) { return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Alatku//urusanku.id//ID', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT', 'UID:' + z(a.mulai) + '-' + Math.random().toString(36).slice(2, 8) + '@urusanku.id', 'DTSTAMP:' + z(new Date()), 'DTSTART:' + z(a.mulai), 'DTEND:' + z(a.selesai), 'SUMMARY:' + es(a.judul), a.ket ? 'DESCRIPTION:' + es(a.ket) : null, 'BEGIN:VALARM', 'TRIGGER:-PT' + (a.ingat || 60) + 'M', 'ACTION:DISPLAY', 'DESCRIPTION:' + es(a.judul), 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', ''].filter(function (x) { return x != null; }).join('\r\n'); };
  D.gcal = function (a) { return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(a.judul) + '&dates=' + z(a.mulai) + '/' + z(a.selesai) + (a.ket ? '&details=' + encodeURIComponent(a.ket) : ''); };
})(typeof window !== 'undefined' ? window : globalThis);
