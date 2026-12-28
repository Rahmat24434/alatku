#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '97105adcc79b4596a8c714d08bd7329546a2fc5e59830811fcf66bb03823685a  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Riwayat terakhir dibuka mencakup buku, lagu, perbaikan, dan dokumen'
git push
