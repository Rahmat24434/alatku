#!/bin/bash
set -euo pipefail
rm pasang.sh
cat kirim.zip.0* > kirim.zip
rm kirim.zip.0*
echo '56c4748840f95fc003e8a7af696d6e2237223c546faaa49d3168fe15b5ce7e6d  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Tambah absensi QR, buku tamu, bel sekolah, nomor antrian, pantun, irregular verb, hiragana, ide nama, cetak poster, dan simulasi kredit'
git push
