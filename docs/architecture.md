# Architecture

## File Structure

```text
src/index.html   Static HTML shell, HUD, Canvas, script loading
src/style.css    Responsive layout, colors, spacing, button and HUD styling
src/game.js      Game constants, state creation, input handling, update loop, rendering
tests/game.test.js   Node built-in tests for pure game logic
scripts/test.sh      Runs automated logic tests
scripts/verify.sh    Runs tests and checks required files
```

## Engineering Review Decision

The current structure is technically viable with only HTML, CSS, and JavaScript. Canvas covers rendering, `requestAnimationFrame` covers the game loop, DOM events cover keyboard and button input, and Node's built-in test runner covers pure game logic without adding a test framework.

No build tool is needed. The browser can load `src/index.html`, `src/style.css`, and `src/game.js` directly. Node can also load `src/game.js` through the guarded `module.exports` block for tests.

## Harness Boundary

This is a single complete MVP harness, not a `starter/` and `complete/` split. The current request standardizes on the Codex basic harness shape, so the teaching flow should use the same files for reading, prompting, small edits, and verification.

If a future workshop needs a TODO-based starter, keep this repository as the reference implementation and derive a separate starter copy from it. Do not mix hidden answer code and participant TODO code in the same `src/game.js` file.

## Runtime Flow

1. `index.html` loads `style.css` and `game.js`.
2. `game.js` waits for `DOMContentLoaded`.
3. `createInitialState()` creates the ready-state game model.
4. Browser input updates a small `input` object.
5. `requestAnimationFrame` calls `updateGame()` and `drawGame()` every frame.
6. HUD text is synchronized from the current state.

## Data Flow

The game uses one plain state object.

```text
keyboard events -> input flags -> updateGame(state, dt, input)
updateGame -> mutates ball, paddle, bricks, score, status
drawGame -> reads state and paints Canvas
syncHud -> reads state and updates DOM text
```

## State Machine

```text
ready --Start button or Space--> playing
playing --ball falls below canvas--> gameOver
playing --all bricks inactive--> cleared
gameOver --Restart button or Space--> playing with fresh state
cleared --Restart button or Space--> playing with fresh state
```

Only these four states are valid: `ready`, `playing`, `gameOver`, and `cleared`.

## Main Responsibilities

- `createInitialState()`: returns a new game model with ball, paddle, bricks, score, and status.
- `movePaddle()`: moves the paddle and clamps it inside the canvas.
- `updateGame()`: applies movement, wall collision, paddle collision, brick collision, scoring, clear state, and gameover state.
- `drawGame()`: paints the background, bricks, paddle, ball, and non-playing overlays.
- `bootstrapBrowserGame()`: connects DOM elements, keyboard events, the start button, and the animation loop.

## `src/game.js` Complexity Budget

`src/game.js` currently fits the teaching goal because it keeps the whole game in one readable file while still separating responsibilities by function. Keep it that way unless the workshop scope changes.

- Keep constants near the top so safe tuning is easy.
- Keep pure logic in functions that can be tested from Node.
- Keep DOM wiring inside `bootstrapBrowserGame()`.
- Keep rendering in `drawGame()` and `drawOverlay()`.
- Avoid adding classes, inheritance, or event buses.
- If the file grows past roughly 350 lines, first remove scope or move optional extensions out of the MVP.
- If any function grows past roughly 60 lines, split by responsibility only when the split makes the beginner mental model clearer.

## Teaching Responsibility Map

The architecture is intentionally beginner-readable.

- Game state is one plain object so Codex prompts can target concrete fields.
- Pure logic functions are exported so tests can run without a browser.
- Browser-only wiring stays in `bootstrapBrowserGame()` so DOM code does not blur the game rules.
- Rendering stays in `drawGame()` so visual polish is separate from collision behavior.
- Constants stay at the top of `game.js` so workshop facilitators can safely demonstrate small changes.

## Why Not A Different Game

The structure is optimized for Breakout.

- Snake would remove paddle and brick collision, making the project easier but less useful for Codex/gstack practice.
- Pong would be smaller, but it has fewer visible completion states and less satisfying QA surface.
- Tetris would require piece rotation, line clearing, grid occupancy, and next-piece state, which is too much for a 1-hour beginner workshop.

## Testing Boundary

The tests target pure game logic exported from `src/game.js`. Canvas drawing and DOM wiring are checked through manual browser QA because the project intentionally avoids external browser test libraries.

## Verification Pipeline

```text
scripts/verify.sh
  -> required file checks
  -> dependency and build-tool guard checks
  -> node --check src/game.js
  -> sh scripts/test.sh
  -> static HTML mount/reference checks
  -> exported game API smoke check
```

This pipeline is appropriate for completion gating because it proves the static harness has not drifted into a package-managed app, the game logic still parses, and the pure rule tests still pass. It does not replace browser QA.

## Extension Boundary

Future extensions should preserve the current data flow. Add new behavior by extending `state`, then update `updateGame()`, then update `drawGame()`, then add tests for pure logic. Avoid adding new frameworks or splitting files until the workshop grows beyond a single-session beginner exercise.
