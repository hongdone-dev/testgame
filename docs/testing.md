# Testing

## Automated Tests

The project uses Node.js built-in tests only. There are no external test frameworks.

Run:

```bash
sh scripts/test.sh
```

Windows PowerShell에서 `sh`가 PATH에 없다면 Git Bash를 사용하거나 다음 직접 명령을 실행합니다.

Equivalent direct command:

```bash
node --test tests/game.test.js
```

Covered logic:

- Initial game state
- Paddle boundary clamping
- Side and top wall bounce
- Paddle bounce
- Brick collision and scoring
- Cleared state when the final brick is removed
- Gameover when the ball falls below the canvas

Not covered by automated tests:

- Canvas pixels and visual layout
- Keyboard event wiring in the browser
- Button click behavior
- Browser console errors

Those checks stay manual or gstack-assisted because the project deliberately avoids external browser automation libraries.

## Completion Verification

Run:

```bash
sh scripts/verify.sh
```

The verification script is the completion gate for everything that can be checked without opening a browser. It performs these checks:

- Node.js is available
- required files exist and are not empty
- forbidden dependency or build files are absent
- `src/game.js` parses with `node --check`
- Node built-in tests pass
- `src/index.html` contains the Canvas mount and local CSS/JS references
- `src/index.html` does not reference external HTTP assets
- `src/game.js` exports `createInitialState`, `movePaddle`, `updateGame`, `circleIntersectsRect`, `GAME_WIDTH`, and `GAME_HEIGHT`
- `createInitialState()` starts in `ready` with 18 bricks

If `scripts/verify.sh` passes, still run the Browser QA Checklist before calling the workshop harness fully reviewed.

## Done Criteria Verification Matrix

| Done Criteria | Automated | Browser QA | gstack QA |
| --- | --- | --- | --- |
| `src/index.html` opens and shows the game | No | Yes | Yes |
| Paddle stays inside the canvas | Yes | Yes | Optional |
| Ball bounces off side and top walls | Yes | Yes | Optional |
| Ball bounces off paddle | Yes | Yes | Optional |
| Brick hit removes a brick and adds 10 points | Yes | Yes | Optional |
| All bricks removed shows `Cleared` | Yes | Yes | Optional |
| Ball lost shows `Game Over` | Yes | Yes | Optional |
| Restart resets score, ball, paddle, and bricks | No | Yes | Yes |
| Browser console has no errors | No | Yes | Yes |
| Required files exist | Yes via `verify.sh` | No | No |
| No external libraries or build tools were added | Yes via `verify.sh` | No | No |
| HTML still points at local CSS, local JS, and Canvas | Yes via `verify.sh` | Yes | Yes |

The project is complete only when the automated checks pass and the browser QA checklist has been performed at least once.

## Browser QA Checklist

- Open `src/index.html` in a modern browser.
- Confirm the initial status is `Ready`.
- Start the game with the button.
- Move the paddle left and right.
- Confirm the paddle stays inside the canvas.
- Confirm the ball bounces off walls and the paddle.
- Confirm a brick disappears when hit.
- Confirm the score increases by 10 for each removed brick.
- Continue or set up play until all bricks are removed.
- Confirm the status changes to `Cleared`.
- Let the ball fall below the canvas.
- Confirm the status changes to `Game Over`.
- Restart and confirm score, ball, paddle, and bricks reset.
- Check the browser console for errors.

## gstack QA Checklist

- Open the local page.
- Capture a screenshot of the initial state.
- Start the game and confirm the Canvas is not blank.
- Watch for console errors.
- Verify restart after gameover.

## Scope Regression Checklist

Before ending a workshop iteration, confirm the MVP did not accidentally grow.

- No new external library files.
- No package manager files.
- No build configuration.
- No sound assets.
- No persistence or ranking feature.
- No mobile-only control requirement.
- No second game mode.
