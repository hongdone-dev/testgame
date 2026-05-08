# AGENTS.md

## Project Role

This repository is a Codex training harness for SDS Consulting Team's 1-hour vibe-coding workshop. The project must stay small, readable, and suitable for JavaScript beginners.

## Working Rules

- Keep the game as a classic Breakout MVP.
- Use only HTML, CSS, and JavaScript.
- Do not add external libraries, package managers, bundlers, or build tools.
- Keep browser execution simple: `src/index.html` must run directly in a modern browser.
- Prefer small functions and plain objects over class-heavy architecture.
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
