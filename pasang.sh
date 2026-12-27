#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo '3ef38dcca7490015d208b3bf7e36848e9aa8998f96312b257b876d454b47bf5b  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Game dam, reversi, titik kotak, perang kapal, cari perbedaan, cari benda, dan lima alat pembuat web'
git push
