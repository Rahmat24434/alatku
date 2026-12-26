#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '41f3584ac10120f12198db22ba8410ea076b84b559e66203cf87691f460c7389  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Tambah kelompok Doa dan Ibadah: doa harian, bacaan sholat, dzikir setelah sholat, dzikir pagi petang'
git push
