#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo '69344d9bebc1c8e6b54538e2886517a9e8867853b20510b1cc718e495c48468d  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Gelombang 13: enam game kumpul satu HP, peribahasa, majas, pintasan keyboard, KKO, huruf hijaiyah, daftar belanja, rencana perjalanan'
git push
