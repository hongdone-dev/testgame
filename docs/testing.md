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
- Side wall bounce
- Brick collision and scoring
- Gameover when the ball falls below the canvas

## Completion Verification

Run:

```bash
sh scripts/verify.sh
```

The verification script checks required files and runs the automated tests.

## Browser QA Checklist

- Open `src/index.html` in a modern browser.
- Confirm the initial status is `Ready`.
- Start the game with the button.
- Move the paddle left and right.
- Confirm the paddle stays inside the canvas.
- Confirm the ball bounces off walls and the paddle.
- Confirm a brick disappears when hit.
- Confirm the score increases by 10 for each removed brick.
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
