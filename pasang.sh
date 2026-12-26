#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '96f03264fd9841cc46bf4c387010cae2951929bc3cf60b0b693ae93eba9ec9a8  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Catat alat yang terakhir dibuka di perangkat pengunjung'
git push
