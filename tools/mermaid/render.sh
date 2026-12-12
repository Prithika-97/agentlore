#!/usr/bin/env bash
# Render a Mermaid file to PNG locally.  Usage: tools/mermaid/render.sh <in.mmd> <out.png> [light|dark]
# Uses Microsoft Edge (pp.json); never run during a video render (low memory).
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"
export PATH="$PATH:/c/Program Files/nodejs"
theme=default; bg=white; [ "$3" = dark ] && theme=dark && bg="#0d1117"
"$HERE/node_modules/.bin/mmdc" -q -p "$HERE/pp.json" -i "$1" -o "$2" -t "$theme" -b "$bg" -s 2
