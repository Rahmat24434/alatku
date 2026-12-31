// Graf jalan darat kasar antar 514 kabupaten/kota: graf Gabriel per pulau + cek daratan + ruas tol. Hasil: data ringkas untuk assets/t-mudik-data.js
import fs from 'node:fs';
const R0='/home/claude/alatku-repo/assets/';const w={Alatku:{}};for(const f of['kota-id.js','peta-id.js','t-jarak.js'])new Function('window','globalThis',fs.readFileSync(R0+f,'utf8'))(w,w);
const K=w.Alatku.KOTA,P=w.Alatku.PETA,J=w.Alatku.JARAK;const N=K.d;
// poligon darat dari jalur peta
const polis=[];{let x=0,y=0,cur=null,sx=0,sy=0;const t=P.d.match(/[Mlz]|-?\d+/g);let c='';for(let i=0;i<t.length;){if(/[Mlz]/.test(t[i])){c=t[i++];if(c==='z'){x=sx;y=sy;continue}}if(c==='M'){x=+t[i++];y=+t[i++];sx=x;sy=y;cur=[[x,y]];polis.push(cur);c='l'}else if(c==='l'){x+=+t[i++];y+=+t[i++];cur.push([x,y])}}}
const pet=k=>[(k[4]-P.b)*P.s,(P.l-k[3])*P.s];
const dalam=(x,y)=>{let c=false;for(const p of polis){for(let i=0,j=p.length-1;i<p.length;j=i++){const[xi,yi]=p[i],[xj,yj]=p[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}}return c};
const dekatDarat=(x,y)=>dalam(x,y)||dalam(x+.7,y)||dalam(x-.7,y)||dalam(x,y+.7)||dalam(x,y-.7);
const grup={};N.forEach((k,i)=>{(grup[J.pulau(k)]=grup[J.pulau(k)]||[]).push(i)});
const E=[];
for(const g of Object.values(grup)){for(let a=0;a<g.length;a++)for(let b=a+1;b<g.length;b++){const i=g[a],j=g[b],d=J.km(N[i],N[j]);if(d>420)continue;const[x1,y1]=pet(N[i]),[x2,y2]=pet(N[j]),mx=(x1+x2)/2,my=(y1+y2)/2,r=((x1-x2)**2+(y1-y2)**2)/4;let ok=true;for(const m of g){if(m===i||m===j)continue;const[x,y]=pet(N[m]);if((x-mx)**2+(y-my)**2<r*0.98){ok=false;break}}if(!ok)continue;let s=0,n=Math.max(4,Math.ceil(d/8));for(let t=1;t<n;t++)if(dekatDarat(x1+(x2-x1)*t/n,y1+(y2-y1)*t/n))s++;const darat=s/(n-1);E.push([i,j,d,darat])}}
fs.writeFileSync('graf.json',JSON.stringify({E}));
console.log('grup',Object.keys(grup).length,Object.entries(grup).filter(x=>x[1].length>5).map(x=>x[0]+':'+x[1].length).join(' '),'tepi',E.length,'tepi lewat laut',E.filter(e=>e[3]<.7).length);
console.log(E.filter(e=>e[3]<.7).map(e=>N[e[0]][1]+' - '+N[e[1]][1]+' '+e[2].toFixed(0)+' '+e[3].toFixed(2)).join('\n'));
