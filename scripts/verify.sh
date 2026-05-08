#!/usr/bin/env sh
set -eu

ROOT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
cd "$ROOT_DIR"

if ! command -v node >/dev/null 2>&1; then
  echo "Node.js is required to verify this harness." >&2
  exit 1
fi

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

for forbidden in package.json package-lock.json pnpm-lock.yaml yarn.lock vite.config.js webpack.config.js node_modules dist build; do
  if [ -e "$forbidden" ]; then
    echo "Forbidden dependency or build artifact found: $forbidden" >&2
    exit 1
  fi
done

node --check src/game.js

sh scripts/test.sh

node <<'NODE'
const fs = require("node:fs");
const html = fs.readFileSync("src/index.html", "utf8");

const requiredHtml = [
  'id="game-canvas"',
  'href="style.css"',
  'src="game.js"',
];

for (const marker of requiredHtml) {
  if (!html.includes(marker)) {
    throw new Error(`Missing HTML marker: ${marker}`);
  }
}

if (/https?:\/\//i.test(html)) {
  throw new Error("index.html must not reference external HTTP assets");
}

const game = require("./src/game.js");
const requiredFunctions = [
  "createInitialState",
  "movePaddle",
  "updateGame",
  "circleIntersectsRect",
];
const requiredConstants = ["GAME_WIDTH", "GAME_HEIGHT"];

for (const name of requiredFunctions) {
  if (typeof game[name] !== "function") {
    throw new Error(`Missing game export: ${name}`);
  }
}

for (const name of requiredConstants) {
  if (typeof game[name] !== "number") {
    throw new Error(`Missing game export: ${name}`);
  }
}

const state = game.createInitialState();
if (state.status !== "ready") {
  throw new Error("Initial game status must be ready");
}
if (!Array.isArray(state.bricks) || state.bricks.length !== 18) {
  throw new Error("Initial game must create 18 bricks");
}
NODE

echo "Verification complete."
