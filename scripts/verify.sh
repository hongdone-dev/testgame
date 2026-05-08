#!/usr/bin/env sh
set -eu

ROOT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
cd "$ROOT_DIR"

required_files="
AGENTS.md
README.md
src/index.html
src/style.css
src/game.js
tests/game.test.js
docs/requirements.md
docs/architecture.md
docs/design.md
docs/tasks.md
docs/testing.md
scripts/test.sh
scripts/verify.sh
"

for file in $required_files; do
  if [ ! -s "$file" ]; then
    echo "Missing or empty required file: $file" >&2
    exit 1
  fi
done

sh scripts/test.sh

node -e "const fs=require('node:fs'); const html=fs.readFileSync('src/index.html','utf8'); if(!html.includes('game-canvas')) { throw new Error('Canvas mount is missing'); }"

echo "Verification complete."
