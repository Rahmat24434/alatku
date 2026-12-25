#!/bin/bash
set -euo pipefail
rm pasang.sh
echo '4ac5168f2d431e0b5bccade3716474de72bfaf2eca170831bd1a7ad95fb6c3d9  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Desainku dan Editor Video: ikon sendiri, gambar pratinjau, dan tautan langsung ke template'
git push
