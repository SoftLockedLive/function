#!/bin/sh
# Renders the app icons from site/icon.svg and scripts/icon-maskable.svg with Inkscape.
set -e
cd "$(dirname "$0")/.."
for s in 180 192 512; do
  inkscape site/icon.svg --export-type=png --export-width=$s --export-filename=site/icon-$s.png >/dev/null 2>&1
done
inkscape scripts/icon-maskable.svg --export-type=png --export-width=512 --export-filename=site/icon-maskable-512.png >/dev/null 2>&1
