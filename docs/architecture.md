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

## Main Responsibilities

- `createInitialState()`: returns a new game model with ball, paddle, bricks, score, and status.
- `movePaddle()`: moves the paddle and clamps it inside the canvas.
- `updateGame()`: applies movement, wall collision, paddle collision, brick collision, scoring, clear state, and gameover state.
- `drawGame()`: paints the background, bricks, paddle, ball, and non-playing overlays.
- `bootstrapBrowserGame()`: connects DOM elements, keyboard events, the start button, and the animation loop.

## Testing Boundary

The tests target pure game logic exported from `src/game.js`. Canvas drawing and DOM wiring are checked through manual browser QA because the project intentionally avoids external browser test libraries.
