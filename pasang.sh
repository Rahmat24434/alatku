#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '2cc27dcabae0acd63fa233b82b1c623a30d7fd1ec88122aa6b2bae4735dfb8cb  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Riwayat terakhir dibuka mencakup Ruang Baca'
git push
