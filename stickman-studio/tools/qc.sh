#!/usr/bin/env bash
# Quality gate for a finished episode: size, fps, duration, loudness, clipping.
# usage: tools/qc.sh file.mp4 [minSec] [maxSec]
set -euo pipefail
f="$1"; lo="${2:-29}"; hi="${3:-46}"
read w h r d < <(ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate:format=duration -of default=nw=1:nk=1 "$f" | tr "\n" " ") || true
lufs=$(ffmpeg -nostdin -i "$f" -af ebur128 -f null /dev/null 2>&1 | grep -E "^\s+I:" | tail -1 | awk '{print $2}')
peak=$(ffmpeg -nostdin -i "$f" -af volumedetect -f null /dev/null 2>&1 | grep max_volume | awk '{print $5}')
ok=1
[ "$w" = 1080 ] && [ "$h" = 1920 ] || { echo "FAIL size ${w}x${h}"; ok=0; }
[ "$r" = "60/1" ] || { echo "FAIL fps $r"; ok=0; }
awk -v d="$d" -v lo="$lo" -v hi="$hi" 'BEGIN{exit !(d>=lo && d<=hi)}' || { echo "FAIL duration $d"; ok=0; }
awk -v p="$peak" 'BEGIN{exit !(p<0)}' || { echo "FAIL clipping (max ${peak} dB)"; ok=0; }
awk -v l="$lufs" 'BEGIN{exit !(l>-20 && l<-13)}' || { echo "WARN loudness $lufs LUFS"; }
echo "size ${w}x${h} | fps $r | ${d}s | ${lufs} LUFS | peak ${peak} dB"
[ $ok = 1 ] && echo "QC PASS" || { echo "QC FAIL"; exit 1; }
