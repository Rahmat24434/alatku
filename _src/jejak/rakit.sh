# Merakit assets/jejak-kerja.js (pekerja jejak gambar) dan menyalin assets/jejak.wasm.
# Butuh: npm i @visioncortex/vtracer@1.1.0 esbuild. inti.js = pemuat dari paket itu yang disesuaikan untuk browser.
set -e; cd /home/claude/vektor
node -e "const fs=require('fs'); fs.writeFileSync('jejak/uji.cjs', fs.readFileSync('jejak/inti.js','utf8')+fs.readFileSync('jejak/olah.js','utf8')+\"\nconst fs=require('fs');const wasmModule=new WebAssembly.Module(fs.readFileSync('/home/claude/vektor/node_modules/@visioncortex/vtracer/pkg/vtracer_wasm_bg.wasm'));let wasm=new WebAssembly.Instance(wasmModule,__wbg_get_imports()).exports;wasm.__wbindgen_start();module.exports={olah,vectorize_rgba,heksa};\")"
(echo '(function () {'; cat jejak/inti.js jejak/olah.js jejak/garis.js jejak/pesan.js; echo '})();') > jejak/gabung.js
npx esbuild jejak/gabung.js --minify --target=es2019 --legal-comments=none "--banner:js=/* VTracer 1.1.0 oleh visioncortex, lisensi MIT atau Apache-2.0, https://github.com/visioncortex/vtracer. Penyiap warna serta pencocok garis dan kurvanya oleh Alatku. */" --outfile=/home/claude/alatku-repo/assets/jejak-kerja.js 2>&1 | tail -2
cp node_modules/@visioncortex/vtracer/pkg/vtracer_wasm_bg.wasm /home/claude/alatku-repo/assets/jejak.wasm
mkdir -p /home/claude/alatku-repo/_src/jejak && cp jejak/inti.js jejak/olah.js jejak/garis.js jejak/pesan.js jejak/rakit.sh /home/claude/alatku-repo/_src/jejak/
