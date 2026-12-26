#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo '0e1903300d597518bd48a15f897317d2cb3be25427b9627f18bd66f615376bca  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Bagan pertandingan, susunan acara dan teks MC, teks AI ke Word, sambung kata'
git push
