#!/bin/sh
# BlackTag — determinism check: run main.ts twice into two
# fresh output directories and require every byte to match.
set -eu
cd "$(dirname "$0")"

rm -rf /tmp/bt-out-a /tmp/bt-out-b
mkdir -p /tmp/bt-out-a /tmp/bt-out-b
MAKEFUN_OUTPUT_DIR=/tmp/bt-out-a node main.ts
MAKEFUN_OUTPUT_DIR=/tmp/bt-out-b node main.ts

if diff -r /tmp/bt-out-a /tmp/bt-out-b > /tmp/bt-diff.txt 2>&1; then
  echo "DETERMINISM PASS: both runs wrote identical bytes"
  echo "dossier.json: $(wc -c < /tmp/bt-out-a/dossier.json) bytes"
  echo "files: $(find /tmp/bt-out-a -type f | wc -l)"
else
  echo "DETERMINISM FAIL: the two runs differ"
  cat /tmp/bt-diff.txt
  exit 1
fi
