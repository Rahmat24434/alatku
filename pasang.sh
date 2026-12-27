#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo 'fe0acaf17a5547f40852ef2ea306876832e852c2d9114a2cd994daea8bcb3d6d  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Alat cetak: papan tanda, label pengiriman, amplop, papan nama meja, nomor dada, label nama, tegak bersambung, kop surat'
git push
