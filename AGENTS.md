# AGENTS.md

## Project Role

This repository is a Codex training harness for SDS Consulting Team's 1-hour vibe-coding workshop. The project must stay small, readable, and suitable for JavaScript beginners.

## Working Rules

- Keep the game as a classic Breakout MVP.
- Use only HTML, CSS, and JavaScript.
- Do not add external libraries, package managers, bundlers, or build tools.
- Keep browser execution simple: `src/index.html` must run directly in a modern browser.
- Prefer small functions and plain objects over class-heavy architecture.
- Keep `src/game.js` understandable for beginners. If it grows past roughly 350 lines or a function grows past roughly 60 lines, first consider reducing scope before splitting files.
- Keep user-facing text short and workshop-friendly.
- Before changing existing files, inspect them first and avoid unrelated edits.
- Before claiming completion, run `scripts/verify.sh` or the equivalent commands listed in `docs/testing.md`.

## File Responsibilities

- `src/index.html`: Static page and Canvas mount point.
- `src/style.css`: Responsive game layout and visual styling.
- `src/game.js`: Game state, input, update loop, collision rules, rendering.
- `tests/game.test.js`: Node built-in tests for pure game logic.
- `docs/`: Requirements, architecture, design, tasks, and testing notes.
- `scripts/`: Lightweight verification commands.

## Scope Guard

Do not add power-ups, sound, mobile touch controls, rankings, stage editors, persistence, or complex physics unless a future workshop explicitly changes the requirements.

## Verification Guard

`scripts/verify.sh` is the completion gate. It must stay lightweight and dependency-free, but it should check all project invariants that can be verified without a browser:

- required files exist and are not empty
- Node.js can parse `src/game.js`
- core game tests pass
- `src/index.html` references the local CSS, local JS, and Canvas mount
- no package manager, build output, or external dependency files have been introduced

Browser behavior remains a manual or gstack QA responsibility because the project intentionally avoids browser automation libraries.
