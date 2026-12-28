/* Alatku: keterangan domain dari sumber terbuka. DNS lewat Cloudflare, umur domain lewat RDAP (pengganti WHOIS).
   Yang dikirim hanya nama domainnya, langsung dari browser pengunjung. */
(function (w) {
  'use strict';
  var A = w.Alatku = w.Alatku || {}, N = A.NET = {};
  var DUA = /\.(co|go|or|ac|sch|web|my|biz|desa|net|mil|com|org|gov|ponpes|edu|ne|nom)\.[a-z]{2}$/;
  N.induk = function (h) { h = String(h).toLowerCase().replace(/\.$/, ''); var p = h.split('.'); return DUA.test('.' + h) ? p.slice(-3).join('.') : p.slice(-2).join('.'); };
  // menerima alamat lengkap, email, atau nama domain
  N.rapikan = function (t) {
    t = String(t || '').trim().replace(/^[<("'\s]+|[>)"'\s,;]+$/g, ''); if (!t) return null; if (/^[^\s@/]+@[^\s@/]+$/.test(t)) t = t.split('@')[1]; if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(t)) t = 'https://' + t.replace(/^\/+/, '');
    try { var u = new URL(t); if (!/^https?:$/.test(u.protocol)) return null; var h = u.hostname.replace(/\.$/, ''), ip = /^(\d{1,3}\.){3}\d{1,3}$/.test(h) || h[0] === '['; if (!ip && !/^([a-z0-9_]([a-z0-9_-]*[a-z0-9_])?\.)+[a-z][a-z0-9-]*[a-z0-9]$/i.test(h)) return null; return { url: u.href, host: h.toLowerCase(), induk: ip ? h : N.induk(h), ip: ip, http: u.protocol === 'http:', jalur: u.pathname + u.search }; } catch (e) { return null; }
  };
  async function ambil(url, o, ms) { var c = new AbortController(), t = setTimeout(function () { c.abort(); }, ms || 12000); try { return await fetch(url, Object.assign({ signal: c.signal, cache: 'no-store', referrerPolicy: 'no-referrer' }, o || {})); } finally { clearTimeout(t); } }
  N.ambil = ambil;
  var DOH = ['https://cloudflare-dns.com/dns-query', 'https://dns.google/resolve'];
  N.dns = async function (nama, jenis) {
    for (var i = 0; i < DOH.length; i++) try { var r = await ambil(DOH[i] + '?name=' + encodeURIComponent(nama) + '&type=' + jenis, { headers: { accept: 'application/dns-json' } }, 8000); if (!r.ok) continue; var j = await r.json(), no = { A: 1, NS: 2, CNAME: 5, SOA: 6, MX: 15, TXT: 16, AAAA: 28, CAA: 257 }[jenis]; return { status: j.Status, ad: !!j.AD, isi: (j.Answer || []).filter(function (x) { return x.type === no; }).map(function (x) { return { d: String(x.data).replace(/\.$/, ''), ttl: x.TTL }; }) }; } catch (e) { /* coba yang berikutnya */ }
    return null;
  };
  // DNS keluarga Cloudflare menjawab 0.0.0.0 untuk alamat yang sudah dikenal berbahaya
  N.saring = async function (nama) { try { var r = await ambil('https://security.cloudflare-dns.com/dns-query?name=' + encodeURIComponent(nama) + '&type=A', { headers: { accept: 'application/dns-json' } }, 8000), j = await r.json(), a = (j.Answer || []).map(function (x) { return x.data; }); return { ada: j.Status === 0 && a.length > 0, blok: a.indexOf('0.0.0.0') >= 0 }; } catch (e) { return null; } };
  function kartu(e, role) { var l = (e || []).filter(function (x) { return (x.roles || []).indexOf(role) >= 0; })[0]; if (!l) return ''; var v = (l.vcardArray || [])[1] || [], f = v.filter(function (x) { return x[0] === 'fn' || x[0] === 'org'; }).map(function (x) { return Array.isArray(x[3]) ? x[3][0] : x[3]; }).filter(Boolean); return f[0] || l.handle || ''; }
  N.rdap = async function (dom) {
    var r; try { r = await ambil('https://rdap.org/domain/' + encodeURIComponent(dom), {}, 15000); } catch (e) { return { galat: 'jaringan' }; } if (r.status === 404) return { kosong: true }; if (!r.ok) return { galat: String(r.status) };
    try { var j = await r.json(), ev = {}; (j.events || []).forEach(function (x) { ev[x.eventAction] = x.eventDate; }); return { daftar: ev.registration || '', habis: ev.expiration || ev['registrar expiration'] || '', ubah: ev['last changed'] || '', registrar: kartu(j.entities, 'registrar'), status: (j.status || []).map(String), ns: (j.nameservers || []).map(function (x) { return String(x.ldhName || '').toLowerCase().replace(/\.$/, ''); }).filter(Boolean), dnssec: !!(j.secureDNS && j.secureDNS.delegationSigned) }; } catch (e) { return { galat: 'isi' }; }
  };
  N.hari = function (t, kini) { var a = Date.parse(t); return isNaN(a) ? null : Math.floor(((kini || Date.now()) - a) / 864e5); };
  N.umur = function (n) { if (n == null) return ''; if (n < 1) return 'hari ini'; if (n < 60) return n + ' hari'; if (n < 730) return Math.floor(n / 30.44) + ' bulan'; var t = Math.floor(n / 365.25), b = Math.floor((n - t * 365.25) / 30.44); return t + ' tahun' + (b ? ' ' + b + ' bulan' : ''); };
  N.tgl = function (t) { var d = new Date(t); return isNaN(d) ? '' : d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }); };
  N.surel = function (mx) { var s = mx.map(function (x) { return x.d.toLowerCase(); }).join(' '); return !s ? '' : /google|googlemail/.test(s) ? 'Google Workspace' : /outlook|protection\.outlook/.test(s) ? 'Microsoft 365' : /zoho/.test(s) ? 'Zoho Mail' : /yandex/.test(s) ? 'Yandex' : /mail\.protonmail|protonmail/.test(s) ? 'Proton Mail' : /cloudflare/.test(s) ? 'Cloudflare Email Routing' : 'Server email sendiri'; };
  // tersambung atau tidak, dilihat dari jaringan pengunjung. Isi halamannya tidak dibaca.
  N.ketuk = async function (url, ms) { var a = performance.now(); try { await ambil(url, { mode: 'no-cors', credentials: 'omit', redirect: 'follow' }, ms || 15000); return { ok: true, ms: Math.round(performance.now() - a) }; } catch (e) { return { ok: false, ms: Math.round(performance.now() - a), lama: e && e.name === 'AbortError' }; } };
})(typeof window !== 'undefined' ? window : globalThis);
