#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo 'd0f34031d3f166a93131623b6592634cff34ad5599e2d995f82d2c57f10afd45  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Twibbon baru 38 bingkai dengan halaman per acara, kalender foto 2027, dan kata-kata akhir tahun'
git push
