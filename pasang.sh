#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo '7867456e43a31f68e32ccce133de81510f2499d208971ca839e25993c85622bc  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Editor video menawarkan template, halaman efek bisa dicoba dengan gambar contoh'
git push
