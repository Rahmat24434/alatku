#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo '9d5d7565286c729cbafbeaaf50930bfaf5d7862ff862cf39327fbc1e61dbeddc  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Word, Excel, dan PowerPoint ke PDF, CSV ke Excel, Excel ke CSV'
git push
