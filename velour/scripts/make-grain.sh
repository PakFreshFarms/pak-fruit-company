#!/usr/bin/env bash
# Generates 12 fine monochrome film-grain plates into public/grain, cycled by
# <Grain/>. Full resolution, very slightly softened so it reads as emulsion,
# not digital noise. JPEG keeps the 12 plates small (~5 MB total).
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p public/grain
rm -f public/grain/*.png
ffmpeg -v error -y -f lavfi -i "color=c=0x808080:s=1088x1928:r=12,format=gray" \
  -vf "noise=alls=26:allf=t,gblur=sigma=0.38" \
  -frames:v 12 -start_number 0 -q:v 2 public/grain/grain-%02d.jpg
echo "grain plates written to public/grain"
