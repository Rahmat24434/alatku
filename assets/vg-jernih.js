/* Alatku: penjernih gambar bergerak di kartu grafis (WebGL2). Tiga tahap: bersihkan bintik (ruang dan waktu), perbesar mengikuti arah garis, lalu tajamkan dan atur detail.
   Tahap pembesaran mengikuti cara EASU dari FidelityFX Super Resolution 1.0, Copyright (c) 2021 Advanced Micro Devices, Inc., lisensi MIT. */
(function () {
  'use strict';
  const A = window.Alatku;
  const VS = '#version 300 es\nout vec2 u;void main(){vec2 p=vec2(gl_VertexID==1?3.0:-1.0,gl_VertexID==2?3.0:-1.0);u=p*0.5+0.5;gl_Position=vec4(p,0.0,1.0);}';
  const KP = '#version 300 es\nprecision highp float;precision highp sampler2D;in vec2 u;out vec4 o;\n';
  // T gambar kini, L hasil sebelumnya, s kuat bersih 0..1, w kuat waktu 0..1
  const BERSIH = KP + `uniform sampler2D T,L;uniform float s,w;
vec3 y(vec3 c){return vec3(dot(c,vec3(.25,.5,.25)),c.r-c.b,dot(c,vec3(-.25,.5,-.25)));}
vec3 r(vec3 c){float a=c.x-c.z;return vec3(a+c.y*.5,c.x+c.z,a-c.y*.5);}
void main(){ivec2 M=textureSize(T,0)-1,p=ivec2(gl_FragCoord.xy);vec3 c=y(texelFetch(T,p,0).rgb);vec3 h=c;
if(s>.01){float sl=mix(.012,.075,s),sc=mix(.03,.16,s);vec3 a=c;vec2 b=vec2(1.);for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){if(i==0&&j==0)continue;vec3 v=y(texelFetch(T,clamp(p+ivec2(i,j),ivec2(0),M),0).rgb),d=v-c;float g=exp(-float(i*i+j*j)/5.),k=dot(d.yz,d.yz);float wl=g*exp(-(d.x*d.x*2.+k*.25)/(2.*sl*sl)),wc=g*exp(-(d.x*d.x+k*.5)/(2.*sc*sc));a+=vec3(wl*v.x,wc*v.yz);b+=vec2(wl,wc);}h=vec3(a.x/b.x,a.yz/b.y);h.x=mix(c.x,h.x,min(1.,s*1.4));}
vec3 z=r(h);
if(w>.01){vec3 a=vec3(0.),b=vec3(0.);for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){ivec2 q=clamp(p+ivec2(i,j),ivec2(0),M);a+=texelFetch(T,q,0).rgb;b+=texelFetch(L,q,0).rgb;}a=(a-b)/9.;float d=dot(a,a);z=mix(z,texelFetch(L,p,0).rgb,w*exp(-d/.0011));}
o=vec4(z,1.);}`;
  const BESAR = KP + `uniform sampler2D T;uniform vec2 K;
vec3 F(ivec2 p){return texelFetch(T,clamp(p,ivec2(0),textureSize(T,0)-1),0).rgb;}float l(vec3 c){return c.b*.5+(c.r*.5+c.g);}
void S(inout vec2 d,inout float n,float w,float a,float b,float c,float e,float f){float dc=e-c,cb=c-b,x=max(abs(dc),abs(cb)),g=e-b;d.x+=g*w;x=clamp(abs(g)/max(x,1e-5),0.,1.);n+=x*x*w;float ec=f-c,ca=c-a;x=max(abs(ec),abs(ca));g=f-a;d.y+=g*w;x=clamp(abs(g)/max(x,1e-5),0.,1.);n+=x*x*w;}
void P(inout vec3 a,inout float b,vec2 f,vec2 d,vec2 n,float lb,float cl,vec3 c){vec2 v=vec2(dot(f,d),dot(f,vec2(-d.y,d.x)))*n;float q=min(dot(v,v),cl),B=.4*q-1.,A=lb*q-1.;B*=B;A*=A;B=1.5625*B-.5625;float w=B*A;a+=c*w;b+=w;}
void main(){vec2 p=gl_FragCoord.xy*K-.5,g=floor(p);p-=g;ivec2 f=ivec2(g);
vec3 b=F(f+ivec2(0,-1)),c=F(f+ivec2(1,-1)),e=F(f+ivec2(-1,0)),m=F(f),G=F(f+ivec2(1,0)),h=F(f+ivec2(2,0)),i=F(f+ivec2(-1,1)),j=F(f+ivec2(0,1)),k=F(f+ivec2(1,1)),q=F(f+ivec2(2,1)),n=F(f+ivec2(0,2)),r=F(f+ivec2(1,2));
float bL=l(b),cL=l(c),eL=l(e),fL=l(m),gL=l(G),hL=l(h),iL=l(i),jL=l(j),kL=l(k),lL=l(q),nL=l(n),oL=l(r);vec2 d=vec2(0.);float len=0.;
S(d,len,(1.-p.x)*(1.-p.y),bL,eL,fL,gL,jL);S(d,len,p.x*(1.-p.y),cL,fL,gL,hL,kL);S(d,len,(1.-p.x)*p.y,fL,iL,jL,kL,nL);S(d,len,p.x*p.y,gL,jL,kL,lL,oL);
float R=dot(d,d);if(R<1./32768.)d=vec2(1.,0.);else d/=sqrt(R);len*=.5;len*=len;float st=1./max(abs(d.x),abs(d.y));vec2 L2=vec2(1.+(st-1.)*len,1.-.5*len);float lb=.5+(.21-.5)*len,cl=1./lb;
vec3 a=vec3(0.);float w=0.;P(a,w,vec2(0.,-1.)-p,d,L2,lb,cl,b);P(a,w,vec2(1.,-1.)-p,d,L2,lb,cl,c);P(a,w,vec2(-1.,1.)-p,d,L2,lb,cl,i);P(a,w,vec2(0.,1.)-p,d,L2,lb,cl,j);P(a,w,-p,d,L2,lb,cl,m);P(a,w,vec2(-1.,0.)-p,d,L2,lb,cl,e);P(a,w,vec2(1.,1.)-p,d,L2,lb,cl,k);P(a,w,vec2(2.,1.)-p,d,L2,lb,cl,q);P(a,w,vec2(2.,0.)-p,d,L2,lb,cl,h);P(a,w,vec2(1.,0.)-p,d,L2,lb,cl,G);P(a,w,vec2(1.,2.)-p,d,L2,lb,cl,r);P(a,w,vec2(0.,2.)-p,d,L2,lb,cl,n);
vec3 x=min(min(m,G),min(j,k)),z=max(max(m,G),max(j,k));o=vec4(clamp(a/w,x,z),1.);}`;
  // a: tajam, b: detail, c: warna, d: terang; r jari-jari penajam dalam piksel hasil; B salinan kecil yang sangat halus
  const TAJAM = KP + `uniform sampler2D T,B;uniform vec4 q;uniform float r;uniform float n;float l(vec3 c){return dot(c,vec3(.299,.587,.114));}
void main(){vec2 x=1./vec2(textureSize(T,0));vec3 e=texture(T,u).rgb,b=texture(T,u+vec2(0.,-x.y)).rgb,d=texture(T,u+vec2(-x.x,0.)).rgb,f=texture(T,u+vec2(x.x,0.)).rgb,h=texture(T,u+vec2(0.,x.y)).rgb;
vec3 m4=min(min(b,d),min(f,h)),M4=max(max(b,d),max(f,h)),a=m4/(4.*max(M4,1e-4)),c=(1.-M4)/(4.*m4-4.);vec3 L=max(-a,c);float lb=max(-.1875,min(max(L.r,max(L.g,L.b)),0.))*min(1.,q.x*1.15);vec3 y=(lb*(b+d+f+h)+e)/(4.*lb+1.);
float le=l(e),s=0.,mn=le,mx=le;for(int i=0;i<8;i++){float t=float(i)*.7853982;float v=l(texture(T,u+vec2(cos(t),sin(t))*x*r).rgb);s+=v;mn=min(mn,v);mx=max(mx,v);}float g=le-s*.125;g*=smoothstep(.003,.022,abs(g));float ly=clamp(l(y)+g*q.x*1.5,mn-.07*q.x,mx+.07*q.x);
float bl=l(texture(B,u).rgb),w=1.-abs(2.*le-1.);ly+=(le-bl)*q.y*(.25+.55*w);ly+=q.w*ly*(1.-ly)*1.6;ly=mix(ly,ly*ly*(3.-2.*ly),q.y*.22);
vec3 z=y+(ly-l(y));float S=max(z.r,max(z.g,z.b))-min(z.r,min(z.g,z.b)),sk=smoothstep(.0,.12,z.r-z.b)*smoothstep(.0,.08,z.r-z.g);z=mix(vec3(ly),z,1.+q.z*(1.-S)*(q.z>0.?1.35-.6*sk:1.));z+=(fract(52.9829189*fract(dot(gl_FragCoord.xy+n,vec2(.06711056,.00583715))))-.5)/255.;o=vec4(clamp(z,0.,1.),1.);}`;
  const HALUS = KP + 'uniform sampler2D T;uniform vec2 d;void main(){vec3 a=texture(T,u).rgb*.2;for(int i=1;i<=4;i++){float w=i==1?.17:i==2?.12:i==3?.07:.04;a+=(texture(T,u+d*float(i)).rgb+texture(T,u-d*float(i)).rgb)*w;}o=vec4(a,1.);}';
  const SALIN = KP + 'uniform sampler2D T;void main(){o=vec4(texture(T,u).rgb,1.);}';
  A.penjernih = function () {
    const kv = document.createElement('canvas'), gl = kv.getContext('webgl2', { alpha: false, antialias: false, depth: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); if (!gl) return null; const f16 = !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float')); gl.getExtension('OES_texture_float_linear');
    const prog = (fs, ns) => { const p = gl.createProgram(); [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]].forEach((x) => { const s = gl.createShader(x[0]); gl.shaderSource(s, x[1]); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error('shader: ' + gl.getShaderInfoLog(s)); gl.attachShader(p, s); }); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('link: ' + gl.getProgramInfoLog(p)); const u = {}; ns.forEach((n) => { u[n] = gl.getUniformLocation(p, n); }); return { p, u }; };
    const P = { bersih: prog(BERSIH, ['T', 'L', 's', 'w']), besar: prog(BESAR, ['T', 'K']), tajam: prog(TAJAM, ['T', 'B', 'q', 'r', 'n']), halus: prog(HALUS, ['T', 'd']), salin: prog(SALIN, ['T']) }; gl.bindVertexArray(gl.createVertexArray()); const X = {}; let no = 0, ada = false;
    const tek = (nm, w, h, hal) => { let t = X[nm]; if (t && t.w === w && t.h === h) return t; if (t) { gl.deleteTexture(t.t); gl.deleteFramebuffer(t.f); } t = X[nm] = { w, h, t: gl.createTexture(), f: gl.createFramebuffer() }; gl.bindTexture(gl.TEXTURE_2D, t.t); if (f16 && hal) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach((z) => gl.texParameteri(gl.TEXTURE_2D, z[0], z[1])); gl.bindFramebuffer(gl.FRAMEBUFFER, t.f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t.t, 0); ada = false; return t; };
    const ikat = (i, t, l) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t.t); gl.uniform1i(l, i); }, gbr = (t, w, h) => { gl.bindFramebuffer(gl.FRAMEBUFFER, t ? t.f : null); gl.viewport(0, 0, w, h); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    // tahap: 'semua' | 'bersih' (ukuran asli, untuk masukan AI) | 'akhir' (sumber sudah diperbesar)
    function proses(src, sw, sh, W, H, o, tahap) {
      if (gl.isContextLost()) throw A.userError('Kartu grafis berhenti merespons. Coba ukuran hasil yang lebih kecil.'); tahap = tahap || 'semua'; if (tahap === 'bersih') { W = sw; H = sh; } if (kv.width !== W || kv.height !== H) { kv.width = W; kv.height = H; } const T = tek('src' + (tahap === 'akhir' ? '2' : ''), sw, sh); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, T.t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, sw, sh, gl.RGBA, gl.UNSIGNED_BYTE, src); let A1 = T; no++;
      if (tahap !== 'akhir') { const a = tek('b0', sw, sh, true), b = tek('b1', sw, sh, true), k = no % 2 ? a : b, l = no % 2 ? b : a; gl.useProgram(P.bersih.p); ikat(0, T, P.bersih.u.T); ikat(1, l, P.bersih.u.L); gl.uniform1f(P.bersih.u.s, o.bintik || 0); gl.uniform1f(P.bersih.u.w, ada && !o.diam ? Math.min(0.78, 0.3 + (o.bintik || 0) * 0.6) * ((o.bintik || 0) > 0.02 ? 1 : 0) : 0); gbr(k, sw, sh); ada = true; A1 = k; if (tahap === 'bersih') { gl.useProgram(P.salin.p); ikat(0, A1, P.salin.u.T); gbr(null, W, H); return kv; } }
      let C = A1, cw = sw, ch = sh; const naik = (nm, w, h) => { const t = tek(nm, w, h, true); gl.useProgram(P.besar.p); ikat(0, C, P.besar.u.T); gl.uniform2f(P.besar.u.K, cw / w, ch / h); gbr(t, w, h); C = t; cw = w; ch = h; }; for (let i = 0; i < 3 && W / cw > 2.2; i++) naik('e' + i, cw * 2, ch * 2); if (W !== cw || H !== ch) naik('c', W, H); /* bertahap dua kali lipat supaya tepinya tidak berundak */ const kw = Math.max(8, Math.round(W / 16)), kh = Math.max(8, Math.round(H / 16)), h1 = tek('h1', kw, kh, true), h2 = tek('h2', kw, kh, true); gl.useProgram(P.salin.p); ikat(0, C, P.salin.u.T); gbr(h1, kw, kh); gl.useProgram(P.halus.p); for (let i = 0; i < 2; i++) { ikat(0, h1, P.halus.u.T); gl.uniform2f(P.halus.u.d, 1.4 / kw, 0); gbr(h2, kw, kh); ikat(0, h2, P.halus.u.T); gl.uniform2f(P.halus.u.d, 0, 1.4 / kh); gbr(h1, kw, kh); }
      gl.useProgram(P.tajam.p); ikat(0, C, P.tajam.u.T); ikat(1, h1, P.tajam.u.B); gl.uniform4f(P.tajam.u.q, o.tajam || 0, o.detail || 0, o.warna || 0, o.terang || 0); gl.uniform1f(P.tajam.u.r, Math.max(1.2, Math.min(5, (o.r || W / sw) * 1.15))); gl.uniform1f(P.tajam.u.n, no % 64 * 5.6); gbr(null, W, H); return kv;
    }
    return { kv, proses, ulang: () => { ada = false; }, maks: gl.getParameter(gl.MAX_TEXTURE_SIZE) };
  };
})();
