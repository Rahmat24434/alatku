#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'a044eb78174461c35a8071e7a48e2b8e27d62e23864281a954d22e1f4e36bbea  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Tambah gempa terkini, cuaca, koordinat, speedometer, kamera GPS, dan game motor'
git push
