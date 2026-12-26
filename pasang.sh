#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo '308eb9c8dcd5a64abde31f388b6435e952ff8aa399d18192b54b335bba73bf3e  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Tambah peta buta, tebak provinsi, peta tematik, daftar provinsi, prompt AI, dan latihan TKA'
git push
