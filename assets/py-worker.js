/* Alatku: menjalankan Python di utas terpisah. Mesinnya Pyodide (CPython dalam WebAssembly, MPL-2.0) dari jsDelivr. */
const CDN = 'https://cdn.jsdelivr.net/pyodide/v314.0.8/full/', dec = new TextDecoder();
let py = null, siap = null, buf = '', akhir = 0, total = 0, tangkap = null, jawab = null, penuh = false;
const kirim = (o, t) => postMessage(o, t || []);
function siram() { if (buf) { kirim({ t: 'tulis', s: buf }); buf = ''; } akhir = performance.now(); }
function tulis(s) { if (tangkap !== null) { if (tangkap.length < 60000) tangkap += s; return; } total += s.length; if (total > 500000) { if (!penuh) { penuh = true; siram(); kirim({ t: 'penuh' }); } return; } buf += s; if (buf.length > 4000 || performance.now() - akhir > 40) siram(); }
const TURTLE = String.raw`
import math as _m, json as _j, _alat
_B = []
_K = {'mode': 1.0, 'derajat': 360.0}
def _kirim():
    if _B:
        _alat.lukis(_j.dumps(_B)); _B.clear()
def _c(*k):
    _B.append(k)
    if len(_B) >= 250: _kirim()
class Vec2D(tuple):
    def __new__(cls, x, y): return tuple.__new__(cls, (x, y))
    def __add__(s, o): return Vec2D(s[0] + o[0], s[1] + o[1])
    def __sub__(s, o): return Vec2D(s[0] - o[0], s[1] - o[1])
    def __mul__(s, o): return s[0] * o[0] + s[1] * o[1] if isinstance(o, Vec2D) else Vec2D(s[0] * o, s[1] * o)
    def __rmul__(s, o): return Vec2D(s[0] * o, s[1] * o)
    def __neg__(s): return Vec2D(-s[0], -s[1])
    def __abs__(s): return _m.hypot(*s)
    def rotate(s, a):
        a = _m.radians(a); return Vec2D(s[0] * _m.cos(a) - s[1] * _m.sin(a), s[0] * _m.sin(a) + s[1] * _m.cos(a))
    def __repr__(s): return '(%.2f,%.2f)' % s
class TurtleGraphicsError(Exception): pass
class Terminator(Exception): pass
def _w(a):
    if len(a) == 1: a = a[0]
    if isinstance(a, str): return a.replace(' ', '').lower()
    if len(a) != 3: raise TurtleGraphicsError('warna tidak dikenal: ' + repr(a))
    f = 255 if _K['mode'] == 1.0 else 1
    r = [round(x * f) for x in a]
    if not all(0 <= x <= 255 for x in r): raise TurtleGraphicsError('nilai warna di luar batas: ' + repr(tuple(a)) + '. Pakai colormode(255) untuk angka 0 sampai 255')
    return '#%02x%02x%02x' % tuple(r)
_LAJU = {'fastest': 0, 'fast': 10, 'normal': 6, 'slow': 3, 'slowest': 1}
class RawTurtle:
    _n = 0
    _semua = []
    def __init__(self, shape='classic', undobuffersize=1000, visible=True):
        self._i = RawTurtle._n; RawTurtle._n += 1; RawTurtle._semua.append(self)
        self._bentuk = shape; self._lihat = visible; self._awal()
        _c('n', self._i, visible, shape)
    def _awal(self):
        self._x = self._y = 0.0; self._h = 0.0; self._pena = True; self._g = 'black'; self._f = 'black'; self._u = 1; self._s = 6; self._isi = None; self._p = 1.0
    def _ke(self, x, y):
        self._x, self._y = float(x), float(y)
        _c('m', self._i, round(self._x, 2), round(self._y, 2), self._pena, self._g, self._u, self._s)
        if self._isi is not None: self._isi.append((round(self._x, 2), round(self._y, 2)))
    def forward(self, d):
        a = _m.radians(self._h); self._ke(self._x + d * _m.cos(a), self._y + d * _m.sin(a))
    def back(self, d): self.forward(-d)
    def _putar(self, a):
        self._h = (self._h + a * 360.0 / _K['derajat']) % 360; _c('h', self._i, round(self._h, 2), self._s)
    def left(self, a): self._putar(a)
    def right(self, a): self._putar(-a)
    def setheading(self, a): self._h = (a * 360.0 / _K['derajat']) % 360; _c('h', self._i, round(self._h, 2), self._s)
    def heading(self): return round(self._h * _K['derajat'] / 360.0, 9)
    def goto(self, x, y=None):
        if y is None: x, y = x
        self._ke(x, y)
    def teleport(self, x=None, y=None, *, fill_gap=False):
        p = self._pena; self._pena = False; self._ke(self._x if x is None else x, self._y if y is None else y); self._pena = p
    def setx(self, x): self._ke(x, self._y)
    def sety(self, y): self._ke(self._x, y)
    def home(self): self._ke(0, 0); self.setheading(0)
    def position(self): return Vec2D(self._x, self._y)
    def xcor(self): return self._x
    def ycor(self): return self._y
    def distance(self, x, y=None):
        x, y = self._t(x, y); return _m.hypot(x - self._x, y - self._y)
    def towards(self, x, y=None):
        x, y = self._t(x, y); return _m.degrees(_m.atan2(y - self._y, x - self._x)) % 360 * _K['derajat'] / 360.0
    def _t(self, x, y):
        if y is not None: return x, y
        return (x._x, x._y) if isinstance(x, RawTurtle) else x
    def circle(self, radius, extent=None, steps=None):
        e = 360.0 if extent is None else extent * 360.0 / _K['derajat']
        if steps is None:
            f = abs(e) / 360.0; steps = 1 + int(min(11 + abs(radius) / 6.0, 59.0) * f)
        w = 1.0 * e / steps; w2 = 0.5 * w; l = 2.0 * radius * _m.sin(_m.radians(w2))
        if radius < 0: l, w, w2 = -l, -w, -w2
        d = _K['derajat']; _K['derajat'] = 360.0
        h0 = self._h; self._h = (self._h + w2) % 360
        for _ in range(steps):
            self.forward(l); self._h = (self._h + w) % 360
        self._h = (self._h - w2) % 360; _c('h', self._i, round(self._h, 2), 0); _K['derajat'] = d
    def dot(self, size=None, *warna):
        if isinstance(size, (str, tuple)): warna = (size,) + warna; size = None
        _c('d', self._i, round(self._x, 2), round(self._y, 2), size or max(self._u + 4, self._u * 2), _w(warna) if warna else self._g)
    def stamp(self): _c('s', self._i); return 1
    def clearstamp(self, i): pass
    def clearstamps(self, n=None): pass
    def penup(self): self._pena = False
    def pendown(self): self._pena = True
    def isdown(self): return self._pena
    def pensize(self, w=None):
        if w is None: return self._u
        self._u = w
    def pencolor(self, *a):
        if not a: return self._g
        self._g = _w(a); _c('w', self._i, self._g, self._f)
    def fillcolor(self, *a):
        if not a: return self._f
        self._f = _w(a); _c('w', self._i, self._g, self._f)
    def color(self, *a):
        if not a: return self._g, self._f
        if len(a) == 2: self._g, self._f = _w((a[0],)), _w((a[1],))
        else: self._g = self._f = _w(a)
        _c('w', self._i, self._g, self._f)
    def filling(self): return self._isi is not None
    def begin_fill(self): self._isi = [(round(self._x, 2), round(self._y, 2))]; _c('bf', self._i)
    def end_fill(self):
        if self._isi and len(self._isi) > 2: _c('ef', self._i, self._isi, self._f)
        self._isi = None
    def speed(self, s=None):
        if s is None: return self._s
        s = _LAJU.get(s, s); self._s = 0 if s > 10 or s < 0.5 else int(round(s))
    def hideturtle(self): self._lihat = False; _c('v', self._i, False)
    def showturtle(self): self._lihat = True; _c('v', self._i, True)
    def isvisible(self): return self._lihat
    def shape(self, n=None):
        if n is None: return self._bentuk
        self._bentuk = n; _c('b', self._i, n, self._p)
    def shapesize(self, a=None, b=None, c=None):
        if a is None: return self._p, self._p, 1
        self._p = a; _c('b', self._i, self._bentuk, a)
    def write(self, arg, move=False, align='left', font=('Arial', 8, 'normal')):
        f = (tuple(font) + (8, 'normal'))[:3] if not isinstance(font, str) else (font, 8, 'normal')
        _c('t', self._i, round(self._x, 2), round(self._y, 2), str(arg), align, f[0], f[1], f[2], self._g)
    def clear(self): _c('c', self._i)
    def reset(self): self._awal(); _c('r', self._i)
    def undo(self): pass
    def clone(self):
        t = Turtle(self._bentuk); i = t._i; t.__dict__.update(self.__dict__); t._i = i; _c('m', i, round(t._x, 2), round(t._y, 2), False, t._g, 1, 0); _c('h', i, round(t._h, 2), 0); _c('w', i, t._g, t._f); return t
    def degrees(self, f=360.0): _K['derajat'] = f
    def radians(self): _K['derajat'] = 2 * _m.pi
    def getscreen(self): return Screen()
    def getturtle(self): return self
    def onclick(self, *a, **k): pass
    def ondrag(self, *a, **k): pass
    def onrelease(self, *a, **k): pass
    def tilt(self, a): pass
    fd = forward; bk = backward = back; lt = left; rt = right; seth = setheading; setpos = setposition = goto; pos = position; pu = up = penup; pd = down = pendown; width = pensize; ht = hideturtle; st = showturtle; turtlesize = shapesize; getpen = getturtle
class Turtle(RawTurtle): pass
Pen = Turtle; RawPen = RawTurtle
class _Layar:
    _bg = 'white'
    def bgcolor(self, *a):
        if not a: return self._bg
        self._bg = _w(a); _c('bg', self._bg)
    def setup(self, width=0.5, height=0.75, startx=None, starty=None):
        if width > 1 and height > 1: _c('sz', width, height); self._uk = (width, height)
    def screensize(self, a=None, b=None, bg=None):
        if a is None: return 400, 300
    def window_width(self): return getattr(self, '_uk', (640, 480))[0]
    def window_height(self): return getattr(self, '_uk', (640, 480))[1]
    def title(self, t): pass
    def tracer(self, n=None, delay=None):
        if n is None: return 1
        _c('i', 0 if n else 1)
    def update(self): _c('u')
    def delay(self, d=None): return 10
    def colormode(self, m=None):
        if m is None: return _K['mode']
        if m in (1, 1.0, 255): _K['mode'] = float(m) if m != 255 else 255
    def mode(self, m=None): return 'standard'
    def clear(self): _c('cs')
    def reset(self):
        _c('cs')
        for t in RawTurtle._semua: t.reset()
    def turtles(self): return list(RawTurtle._semua)
    def textinput(self, judul, tanya): return input(str(tanya) + ' ')
    def numinput(self, judul, tanya, default=None, minval=None, maxval=None):
        s = input(str(tanya) + ' ').strip(); return float(s) if s else default
    def mainloop(self): _kirim()
    def exitonclick(self): _kirim()
    def bye(self): _kirim()
    def listen(self, *a, **k): pass
    def onkey(self, *a, **k): _alat.kabar('Program turtle di sini tidak bisa menerima tekanan tombol. Gambarnya tetap tampil.')
    def onclick(self, *a, **k): pass
    def ontimer(self, fun, t=0): _alat.kabar('Perintah ontimer tidak didukung di sini.')
    def register_shape(self, *a, **k): pass
    def bgpic(self, *a, **k): pass
    def getcanvas(self): return None
    clearscreen = clear; resetscreen = reset; onscreenclick = onclick; onkeypress = onkey; onkeyrelease = onkey; addshape = register_shape; done = mainloop
_L = _Layar()
def Screen(): return _L
_T = None
def _bawaan():
    global _T
    if _T is None: _T = Turtle()
    return _T
def _buat(n):
    def f(*a, **k): return getattr(_bawaan(), n)(*a, **k)
    f.__name__ = n; return f
for _n in [x for x in dir(RawTurtle) if not x.startswith('_')]: globals()[_n] = _buat(_n)
for _n in [x for x in dir(_Layar) if not x.startswith('_')]:
    if _n not in ('clear', 'reset', 'onclick'): globals()[_n] = getattr(_L, _n)
`;
const AWAL = String.raw`
import sys, builtins, traceback, random, io, json, ast, inspect, os, warnings
import _alat
from pyodide.ffi import run_sync, can_run_sync, to_js
class _PerluMasukan(BaseException): pass
_st = {'ulang': [], 'cek': False}
def _masukan(p=''):
    p = str(p)
    if not _st['cek']: sys.stdout.write(p); sys.stdout.flush()
    t = sys.modules.get('turtle')
    if t: t._kirim()
    if _st['ulang']: v = _st['ulang'].pop(0)
    elif _st['cek']: raise EOFError('masukan habis')
    elif can_run_sync(): v = run_sync(_alat.minta(p))
    else: raise _PerluMasukan()
    if not _st['cek']: print(v)
    return v
builtins.input = _masukan
def _plot(*a, **k):
    m = sys.modules.get('matplotlib.pyplot')
    if not m: return
    for n in m.get_fignums():
        b = io.BytesIO()
        with warnings.catch_warnings():
            warnings.simplefilter('ignore'); m.figure(n).savefig(b, format='png', dpi=120, bbox_inches='tight')
        _alat.gambar(to_js(b.getvalue()))
    m.close('all')
def _galat(e):
    j = type(e).__name__; br = None; jj = []
    if isinstance(e, SyntaxError) and e.filename == 'program.py': br = e.lineno
    tb = e.__traceback__
    for f in traceback.extract_tb(tb):
        if f.filename == 'program.py': jj.append(f.lineno)
    if br is None and jj: br = jj[-1]
    while tb and tb.tb_frame.f_code.co_filename != 'program.py': tb = tb.tb_next
    lg = traceback.format_exception(type(e), e, tb); ps = ''.join(lg[-1:]).strip().split('\n')[-1]
    i = ps.find(j)
    if i >= 0 and ps[:i].replace('.', '').replace('_', '').isalnum() | (i == 0): ps = ps[i + len(j):].lstrip(': ')
    return {'t': 'galat', 'j': j, 'p': ps, 'b': br, 'k': jj[0] if len(jj) > 1 else None, 'l': ''.join(lg)[-3000:]}
_asli = set(sys.modules)
def _jalankan(src, ulang, benih, cek):
    _st['ulang'] = list(ulang); _st['cek'] = cek; random.seed(benih)
    for m in list(sys.modules):
        if m == 'turtle' or (m not in _asli and getattr(sys.modules[m], '__file__', None) and str(sys.modules[m].__file__).startswith('/home/pyodide/')): sys.modules.pop(m, None)
    ns = {'__name__': '__main__', '__builtins__': builtins}; o = {'t': 'selesai'}
    try:
        if 'matplotlib' in src:
            import matplotlib.pyplot as _p
            _p.close('all'); _p.show = _plot
        k = compile(src, 'program.py', 'exec', flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)
        if k.co_flags & inspect.CO_COROUTINE: run_sync(eval(k, ns))
        else: exec(k, ns)
        _plot()
    except _PerluMasukan: o = {'t': 'perlu'}
    except SystemExit: pass
    except BaseException as e: o = _galat(e)
    try: sys.stdout.flush(); sys.stderr.flush()
    except Exception: pass
    t = sys.modules.get('turtle')
    if t and not cek: t._kirim()
    return json.dumps(o)
`;
async function muat() {
  const { loadPyodide } = await import(CDN + 'pyodide.mjs');
  py = await loadPyodide({ indexURL: CDN, env: { PYTHONUNBUFFERED: '1', MPLBACKEND: 'AGG', HOME: '/home/pyodide' } });
  const w = { write: (b) => { tulis(dec.decode(b, { stream: true })); return b.length; }, isatty: false }; py.setStdout(w); py.setStderr(w);
  py.registerJsModule('_alat', { minta: (p) => new Promise((ya) => { siram(); jawab = ya; kirim({ t: 'minta', p }); }), gambar: (u) => { siram(); const b = new Uint8Array(u); kirim({ t: 'gambar', b }, [b.buffer]); }, lukis: (s) => { if (tangkap === null) kirim({ t: 'lukis', s }); }, kabar: (s) => kirim({ t: 'kabar', s }) });
  const lib = py.runPython('import site; site.getsitepackages()[0]'); py.FS.writeFile(lib + '/turtle.py', TURTLE); py.runPython(AWAL); kirim({ t: 'siap', v: py.runPython('import platform; platform.python_version()') });
}
async function jalan(d, cek) {
  const f = py.globals.get('_jalankan'), l = py.toPy(d.ulang || []); try { return JSON.parse(f.callPromising && !cek ? await f.callPromising(d.src, l, d.benih || 1, !!cek) : f(d.src, l, d.benih || 1, !!cek)); } finally { l.destroy(); f.destroy(); }
}
onmessage = async (e) => {
  const d = e.data; if (d.t === 'isi') { const j = jawab; jawab = null; if (j) j(d.s); return; }
  try { if (!siap) siap = muat(); await siap; } catch (x) { siap = null; kirim({ t: 'gagal', s: String(x && x.message || x) }); return; }
  if (d.t === 'muat') return; total = 0; penuh = false; buf = ''; akhir = 0;
  try { await py.loadPackagesFromImports(d.src, { messageCallback: (m) => { const c = /^Loading (.+)/.exec(m); if (c) kirim({ t: 'kabar', s: 'Mengunduh ' + c[1] + '...' }); }, errorCallback: () => {} }); } catch (x) { /* kodenya salah tulis; nanti dilaporkan saat dijalankan */ }
  if (d.t === 'jalan') { kirim({ t: 'mulai' }); const r = await jalan(d); siram(); kirim(r); }
  if (d.t === 'cek') { const H = []; for (const k of d.kasus) { tangkap = ''; const r = await jalan({ src: d.src, ulang: k[0], benih: 1 }, true); H.push({ r, o: tangkap }); tangkap = null; if (r.t === 'galat') break; } kirim({ t: 'hasil', h: H }); }
};
