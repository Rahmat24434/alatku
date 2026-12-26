#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo '7e77cd73d932bfafdb16e395ec6c46628bda2476c589f90f6f621f91fc69736d  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm '25 template Excel, 7 halaman topik, dan daftar rumus Excel'
git push
