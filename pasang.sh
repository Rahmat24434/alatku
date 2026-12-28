#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.?? > kirim.zip
rm kirim.zip.??
echo 'e61788dc529459beca4955de1672fcda4e01f623fa2ac6b3c8acfb17967177f1  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Lab Keamanan Web: 46 latihan, lima bentuk (situs, kode, server, kasus CSIRT, penipuan)'
git push
