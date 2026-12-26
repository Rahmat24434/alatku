#!/bin/bash
set -euo pipefail
rm pasang.sh
echo 'ae446f72d3cb07adc2b11d403f4a323da758e37d84817b49114bc07ad77d32e5  kirim.zip' | sha256sum -c
unzip -oq kirim.zip
rm kirim.zip
git config user.name 'github-actions[bot]'
git config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git add -A
git commit -qm 'Tambah ludo, solitaire, spider, freecell, kunci gitar, transpose chord, dan drum online'
git push
