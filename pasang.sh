#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '2237b32bbeb9d3753a8206ef77a496de70af65d04671fac26c01c00b97f82448  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Tautan ke dongeng, pembuat komik, target khatam, dan jurnal membaca'
git push
