#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo '9fc70ca92f113ec4e6b2bacceadedf6a05a569781b7e14662ffe30edd0303c1b  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Alat medsos, 8 alat video baru, stiker WA, hapus objek, dan gelombang musik di editor'
git push
