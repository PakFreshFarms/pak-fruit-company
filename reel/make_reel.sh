#!/usr/bin/env bash
# usage: reel/make_reel.sh [SONG] [OUT_DIR]   (defaults: first mp3/m4a in ./music, ./out)
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SONG="${1:-$(ls "$ROOT"/music/*.{mp3,m4a,MP3,M4A} 2>/dev/null | head -1 || true)}"
OUT="${2:-$ROOT/out}"
[ -n "$SONG" ] || { echo "no song found in $ROOT/music" >&2; exit 1; }
mkdir -p "$OUT"
python3 "$ROOT/reel/analyze_music.py" "$SONG" "$OUT"
python3 "$ROOT/reel/reel.py" "$OUT/timeline.json" "$OUT/waterfront_reel_silent.mp4"
ffmpeg -y -loglevel error -i "$OUT/waterfront_reel_silent.mp4" -i "$OUT/soundtrack.m4a" \
  -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "$OUT/waterfront_reel_music.mp4"
ls -la "$OUT"/*.mp4
