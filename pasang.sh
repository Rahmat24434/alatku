#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo 'e682a4f60455c2664319b915048a540b35983aea760b6004f4671a40b4adeaa4  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Buku nilai, jurnal PKL, LKPD, narasi rapor PAUD, kartu, ceklis, dan label'
git push
