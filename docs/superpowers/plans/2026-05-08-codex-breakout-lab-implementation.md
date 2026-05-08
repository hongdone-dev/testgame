# Codex Breakout Lab Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and verify a small Breakout MVP for a 1-hour SDS Consulting Team Codex vibe-coding workshop.

**Architecture:** A static browser game loads `src/index.html`, `src/style.css`, and `src/game.js` directly with no build step. `src/game.js` keeps beginner-readable game state, pure update logic, Canvas rendering, DOM wiring, and guarded Node exports for tests.

**Tech Stack:** HTML, CSS, JavaScript, Canvas, Node.js built-in test runner, POSIX shell scripts.

---

## Selected Game

The selected game is classic Breakout, named **Codex Breakout Lab** in the UI.

Keep Breakout. Do not switch to Snake, Pong, Tetris, shooting games, or a custom variant. Breakout is the right size for the training goal because it demonstrates state, input, game loop, collision, score, Canvas rendering, restart, automated logic tests, and browser/gstack QA without adding too much game design.

## MVP Scope

- Canvas-based single game screen
- Header with workshop label, game title, score, status, and start/restart button
- Paddle left/right movement with ArrowLeft/ArrowRight and A/D
- One ball
- Side wall and top wall bounce
- Paddle bounce
- 3 rows by 6 columns of bricks, 18 bricks total
- Brick labels: `HTML`, `CSS`, `JS`, `Codex`, `gstack`, `Superpowers`
- Brick hit removes the brick and adds 10 points
- `ready`, `playing`, `gameOver`, and `cleared` states only
- Ball lost below the canvas means immediate gameover
- Start/restart by button or Space when not playing
- Logic tests using Node's built-in test runner
- Completion verification through `scripts/verify.sh`
- Browser QA through `docs/testing.md`

## Non-Goals

- No external libraries
- No package manager
- No build tools
- No test framework beyond Node's built-in test runner
- No power-ups
- No lives system
- No sound
- No mobile touch controls
- No ranking, persistence, or progress tracking
- No stage editor
- No second game mode
- No `starter/` and `complete/` split in this basic harness
- No screen-reader playable mode
- No decorative hero page, sidebar, nested cards, stock image, or marketing section

## File Structure

```text
classic-game/
├── AGENTS.md
├── README.md
├── src/
│   ├── index.html
│   ├── style.css
│   └── game.js
├── tests/
│   └── game.test.js
├── docs/
│   ├── requirements.md
│   ├── architecture.md
│   ├── design.md
│   ├── tasks.md
│   ├── testing.md
│   └── superpowers/
│       └── plans/
│           └── 2026-05-08-codex-breakout-lab-implementation.md
└── scripts/
    ├── test.sh
    └── verify.sh
```

File responsibilities:

- `AGENTS.md`: Codex project rules and scope guardrails.
- `README.md`: human-facing project summary, execution, controls, and verification.
- `src/index.html`: static shell, HUD, Canvas mount, local script/style references.
- `src/style.css`: responsive layout, HUD styling, native Canvas size behavior.
- `src/game.js`: game constants, state creation, pure game update rules, Canvas drawing, DOM input, restart loop, Node exports.
- `tests/game.test.js`: pure logic tests for state, movement, collisions, score, cleared, and gameover.
- `docs/requirements.md`: selected game, MVP, non-goals, done criteria, extension path.
- `docs/architecture.md`: data flow, state machine, `game.js` complexity budget, verification pipeline.
- `docs/design.md`: screen composition, UX, visual direction, responsive behavior, accessibility.
- `docs/tasks.md`: completed work, review updates, workshop flow, extension backlog.
- `docs/testing.md`: automated/browser/gstack QA checklist and done-criteria matrix.
- `scripts/test.sh`: lightweight automated test runner.
- `scripts/verify.sh`: completion gate for non-browser checks.

## Game Rules

State machine:

```text
ready --Start button or Space--> playing
playing --ball falls below canvas--> gameOver
playing --all bricks inactive--> cleared
gameOver --Restart button or Space--> playing with fresh state
cleared --Restart button or Space--> playing with fresh state
```

Canvas constants:

```js
const GAME_WIDTH = 720;
const GAME_HEIGHT = 480;
const BRICK_ROWS = 3;
const BRICK_COLUMNS = 6;
const BRICK_WIDTH = 96;
const BRICK_HEIGHT = 28;
const BRICK_GAP = 12;
const BRICK_TOP = 68;
const BRICK_LEFT = 42;
const BRICK_LABELS = ["HTML", "CSS", "JS", "Codex", "gstack", "Superpowers"];
```

Core rules:

- The paddle is clamped between `0` and `GAME_WIDTH - paddle.width`.
- The ball moves by `vx * deltaSeconds` and `vy * deltaSeconds`.
- A large frame delta is capped with `Math.min(deltaSeconds, 1 / 30)`.
- Left wall collision makes `vx` positive.
- Right wall collision makes `vx` negative.
- Top wall collision makes `vy` positive.
- Paddle collision makes `vy` negative and adjusts `vx` by hit offset.
- Active brick collision sets `brick.active = false`, increments `score` by `10`, and reverses `vy`.
- If all bricks are inactive, status becomes `cleared`.
- If the ball falls below the canvas, status becomes `gameOver`.

## Implementation Steps

### Task 1: Lock Scope And Baseline

**Files:**
- Read: `AGENTS.md`
- Read: `docs/requirements.md`
- Read: `docs/architecture.md`
- Read: `docs/design.md`
- Read: `docs/testing.md`

- [ ] **Step 1: Confirm the project is still the Breakout MVP**

Check that `docs/requirements.md` still says the selected game is Breakout and that the MVP guardrails still include 18 bricks, one ball, no lives, one level, and four game states.

Expected: Breakout remains selected, with no scope expansion.

- [ ] **Step 2: Confirm no dependency files exist**

Run:

```bash
git status --short
test ! -e package.json
test ! -e node_modules
test ! -e vite.config.js
test ! -e webpack.config.js
```

Expected: `git status --short` may show intentional local edits, but the dependency/build-tool checks exit 0.

- [ ] **Step 3: Keep the current file structure**

Do not add new source directories. The implementation must stay in:

```text
src/index.html
src/style.css
src/game.js
tests/game.test.js
scripts/test.sh
scripts/verify.sh
```

Expected: no new app framework structure appears.

### Task 2: Define Logic Tests Before Changing Game Rules

**Files:**
- Modify if missing: `tests/game.test.js`
- Run: `node --test tests/game.test.js`

- [ ] **Step 1: Ensure core logic tests cover the MVP**

`tests/game.test.js` must cover these behaviors:

```js
test("createInitialState sets up a ready breakout game", () => {});
test("movePaddle keeps the paddle inside the canvas", () => {});
test("updateGame bounces the ball off a side wall", () => {});
test("updateGame bounces the ball off the top wall", () => {});
test("updateGame bounces the ball off the paddle", () => {});
test("updateGame removes a brick and increases the score", () => {});
test("updateGame marks the game cleared when the last brick is removed", () => {});
test("updateGame marks game over when the ball falls below the canvas", () => {});
```

Expected in the current harness: all 8 tests pass.

Expected if rebuilding from empty or broken game logic: tests fail because exported functions or behavior are missing.

- [ ] **Step 2: Run the tests**

Run:

```bash
node --test tests/game.test.js
```

Expected current output:

```text
tests 8
pass 8
fail 0
```

- [ ] **Step 3: If a test is missing, add it before implementation**

Use Node's built-in `node:test` and `node:assert/strict` only:

```js
const test = require("node:test");
const assert = require("node:assert/strict");
```

Expected: no Jest, Vitest, Playwright, or browser automation dependency is introduced.

### Task 3: Implement Or Preserve Core Game Logic

**Files:**
- Modify: `src/game.js`
- Test: `tests/game.test.js`

- [ ] **Step 1: Keep the public test API stable**

`src/game.js` must export these functions and constants for Node tests:

```js
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    createInitialState,
    movePaddle,
    updateGame,
    circleIntersectsRect,
    GAME_WIDTH,
    GAME_HEIGHT,
  };
}
```

Expected: `require("./src/game.js")` works in Node without a DOM.

- [ ] **Step 2: Keep initial state deterministic**

`createInitialState()` must return:

```js
{
  status: "ready",
  score: 0,
  ball: { x: 360, y: 388, radius: 8, vx: 170, vy: -210 },
  paddle: { x: 308, y: 438, width: 104, height: 14, speed: 420 },
  bricks: createBricks()
}
```

Expected: `state.bricks.length === 18` and every brick starts active.

- [ ] **Step 3: Keep `updateGame()` as the single rule engine**

`updateGame(state, deltaSeconds, input)` owns:

```text
playing guard
delta cap
paddle movement
ball movement
wall collision
paddle collision
brick collision
score update
cleared state
gameOver state
```

Expected: no duplicate collision rules are added in DOM event handlers or drawing functions.

- [ ] **Step 4: Run core logic tests**

Run:

```bash
node --test tests/game.test.js
```

Expected: 8 tests pass, 0 fail.

### Task 4: Implement Or Preserve Browser Shell

**Files:**
- Modify: `src/index.html`
- Modify: `src/style.css`
- Read: `docs/design.md`

- [ ] **Step 1: Keep `index.html` dependency-free**

`src/index.html` must contain only local asset references:

```html
<link rel="stylesheet" href="style.css">
<script src="game.js"></script>
```

Expected: no `http://`, `https://`, CDN, import map, module bundler, or package-managed asset appears.

- [ ] **Step 2: Keep the HUD and Canvas mount**

`src/index.html` must include these IDs:

```html
<strong id="score">0</strong>
<span class="hud-item" id="status" aria-live="polite">Ready</span>
<button id="restart-button" type="button">Start</button>
<canvas id="game-canvas" width="720" height="480" aria-label="Codex Breakout Lab game canvas">Canvas is required to play Codex Breakout Lab.</canvas>
```

Expected: `scripts/verify.sh` finds `id="game-canvas"`, `href="style.css"`, and `src="game.js"`.

- [ ] **Step 3: Keep Canvas native size on desktop**

`src/style.css` must keep the board from scaling above its drawing size:

```css
canvas {
  aspect-ratio: 3 / 2;
  max-width: 720px;
  width: 100%;
}
```

Expected: desktop game board stays crisp; narrow screens scale down without horizontal scrolling.

- [ ] **Step 4: Keep the first screen playable**

Do not add hero sections, instruction cards, sidebars, or marketing copy to `src/index.html`.

Expected: the first visible experience remains title, HUD, button, and Canvas game board.

### Task 5: Implement Browser Loop And Controls

**Files:**
- Modify: `src/game.js`
- Test: manual browser QA in `docs/testing.md`

- [ ] **Step 1: Keep DOM wiring isolated**

`bootstrapBrowserGame()` must own DOM lookup, keyboard events, button click, HUD sync, and `requestAnimationFrame`.

Expected: pure functions remain testable from Node.

- [ ] **Step 2: Preserve control mapping**

Keyboard behavior must remain:

```text
ArrowLeft or A -> input.left = true
ArrowRight or D -> input.right = true
Space when not playing -> start fresh game
```

Expected: no mouse drag, touch controls, or alternate mode is added.

- [ ] **Step 3: Preserve HUD state names**

`syncHud()` must display:

```text
Ready
Playing
Game Over
Cleared
```

Expected: color is not the only state signal.

- [ ] **Step 4: Run browser smoke QA**

Open `src/index.html` directly in a browser or serve it:

```bash
python -m http.server 8080 -d src
```

Expected: initial status is `Ready`, the Start button starts play, and the Canvas is not blank.

### Task 6: Keep Docs Aligned With The Implementation

**Files:**
- Modify: `README.md`
- Modify: `docs/requirements.md`
- Modify: `docs/architecture.md`
- Modify: `docs/design.md`
- Modify: `docs/tasks.md`
- Modify: `docs/testing.md`

- [ ] **Step 1: Check requirements match code**

Confirm these documented constraints match `src/game.js`:

```text
18 bricks
one ball
no lives
one level
10 points per brick
ready / playing / gameOver / cleared
```

Expected: docs and code describe the same game.

- [ ] **Step 2: Check testing docs match actual tests**

Confirm `docs/testing.md` lists the same 8 automated behaviors as `tests/game.test.js`.

Expected: Done Criteria matrix does not claim automated coverage for behavior that is only browser QA.

- [ ] **Step 3: Check tasks stay scoped**

`docs/tasks.md` may list post-class extensions, but those extension items must remain unchecked and outside the MVP.

Expected: no extension is accidentally promoted into the implementation plan.

### Task 7: Strengthen And Run Completion Verification

**Files:**
- Modify: `scripts/test.sh`
- Modify: `scripts/verify.sh`
- Run: `scripts/verify.sh`

- [ ] **Step 1: Keep `scripts/test.sh` simple**

`scripts/test.sh` should remain:

```sh
#!/usr/bin/env sh
set -eu

ROOT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
cd "$ROOT_DIR"

node --test tests/game.test.js
```

Expected: no npm script or package manager dependency is needed.

- [ ] **Step 2: Keep `scripts/verify.sh` as the completion gate**

`scripts/verify.sh` must check:

```text
Node.js exists
required files exist and are non-empty
forbidden dependency/build files are absent
node --check src/game.js
sh scripts/test.sh
HTML has game-canvas, style.css, and game.js
HTML has no external HTTP assets
game.js exports createInitialState, movePaddle, updateGame
initial state is ready
initial brick count is 18
```

Expected: verification fails fast when scope creep or syntax breakage appears.

- [ ] **Step 3: Run final verification**

Run on Git Bash:

```bash
sh scripts/verify.sh
```

Windows PowerShell equivalent when `sh` is not on PATH:

```powershell
& 'C:\Program Files\Git\bin\bash.exe' scripts/verify.sh
```

Expected output:

```text
tests 8
pass 8
fail 0
Verification complete.
```

### Task 8: Final Browser QA

**Files:**
- Read: `docs/testing.md`
- Open: `src/index.html`

- [ ] **Step 1: Run the Browser QA Checklist**

Use `docs/testing.md` and confirm:

```text
Ready is visible
Start works
paddle moves left and right
paddle stays inside canvas
ball bounces off walls and paddle
brick disappears on hit
score increases by 10
Cleared appears when all bricks are inactive
Game Over appears when the ball is lost
Restart resets score, ball, paddle, and bricks
browser console has no errors
```

Expected: all checks pass.

- [ ] **Step 2: Run gstack QA if available**

Use the gstack/browser workflow to open the local page, capture the initial state, start the game, watch console errors, and verify restart after gameover.

Expected: Canvas is visible and nonblank; no browser console errors are observed.

## Verification Checklist

Automated:

- [ ] `node --test tests/game.test.js` passes with 8 tests.
- [ ] `sh scripts/test.sh` passes.
- [ ] `sh scripts/verify.sh` passes.
- [ ] `node --check src/game.js` passes.
- [ ] No `package.json`, lockfile, `node_modules`, `dist`, `build`, Vite, or Webpack config exists.

Browser:

- [ ] `src/index.html` opens directly.
- [ ] Initial status is `Ready`.
- [ ] Start button begins play.
- [ ] Space starts/restarts only when not playing.
- [ ] ArrowLeft/A and ArrowRight/D move the paddle.
- [ ] Paddle stays inside the Canvas.
- [ ] Ball bounces off walls and paddle.
- [ ] Brick hit removes a brick and increases score.
- [ ] Last brick removal shows `Cleared`.
- [ ] Ball lost shows `Game Over`.
- [ ] Restart resets the board.
- [ ] Browser console has no errors.

Scope:

- [ ] No external libraries.
- [ ] No build tools.
- [ ] No power-ups, lives, sound, ranking, persistence, stage editor, or mobile touch controls.
- [ ] `src/game.js` stays understandable for beginners; if it grows past roughly 350 lines, reduce scope before splitting.

## Risks and Mitigations

| Risk | Impact | Mitigation |
| --- | --- | --- |
| `src/game.js` grows too large | Beginners stop understanding the workshop flow | Keep optional extensions out; split only if a function exceeds roughly 60 lines and the split clarifies responsibility |
| Verification drifts from docs | The class trusts a check that no longer proves the MVP | Keep `docs/testing.md` and `scripts/verify.sh` aligned whenever tests or done criteria change |
| Browser behavior is not automated | DOM wiring or Canvas rendering could break while Node tests pass | Always run Browser QA after `scripts/verify.sh`; use gstack for console and screenshot checks when available |
| External dependency sneaks in | The harness stops being a no-build beginner project | `scripts/verify.sh` blocks package files, build artifacts, and external HTTP assets |
| Visual polish expands into a landing page | Workshop time shifts from game logic to marketing layout | Keep the first screen as the game; put teaching material in docs only |
| Harder game features enter MVP | 1-hour session becomes too much for JS beginners | Keep lives, power-ups, second levels, sound, and touch controls as post-class extension ideas only |

## Execution Options

1. **Subagent-Driven** - Recommended for the advanced course. Split independent work across agents: docs alignment, logic/tests, UI/accessibility, verification. This is faster when learners are practicing multi-agent coordination.

2. **Inline Execution** - Recommended for the default course. Execute the steps in this session in order, with checkpoints after tests and final verification. This is easier for a 1-hour beginner workshop because the whole class follows one visible thread.
