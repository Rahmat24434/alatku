#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo 'f7b320cd7344f64d0f9da7a410f1ec3c464129f6d3be5b9ab1c1c44adbec3be4  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Tiga puluh alat baru: daftar bawaan, kesehatan keluarga, warga, sekolah, rumah, dan kebiasaan'
git push
