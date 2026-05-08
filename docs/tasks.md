# Tasks

## Completed MVP Tasks

- [x] Create Codex basic harness directory structure.
- [x] Add browser entry point in `src/index.html`.
- [x] Add responsive visual styling in `src/style.css`.
- [x] Add game constants and initial state in `src/game.js`.
- [x] Add paddle movement with canvas boundary clamping.
- [x] Add ball movement and wall collision.
- [x] Add paddle collision.
- [x] Add brick collision, brick removal, and score increase.
- [x] Add gameover state when the ball falls below the canvas.
- [x] Add cleared state when all bricks are removed.
- [x] Add start and restart flow.
- [x] Add Node built-in tests for core game logic.
- [x] Add project documentation.
- [x] Add test and verification scripts.

## Office-Hours Review Updates

- [x] Confirm Breakout remains the right game for a 1-hour JavaScript beginner workshop.
- [x] Document why easier games are not better for this training goal.
- [x] Document why harder games should remain extension ideas only.
- [x] Tighten MVP guardrails around brick count, game states, scoring, and gameover.
- [x] Make Non-Goals explicit enough to prevent scope creep.
- [x] Map Done Criteria to automated, browser, and gstack verification.
- [x] Expand automated tests for top wall, paddle bounce, and cleared state.

## Engineering Review Updates

- [x] Confirm the MVP is implementable with direct browser-loaded HTML/CSS/JavaScript.
- [x] Confirm the file structure is appropriate for a small Codex training harness.
- [x] Document the `src/game.js` complexity budget and split threshold.
- [x] Document the valid game states and transitions.
- [x] Strengthen completion verification around syntax, required files, local asset references, and dependency creep.
- [x] Keep browser interaction verification in docs/gstack QA instead of adding browser automation dependencies.

## Design Review Updates

- [x] Confirm the first screen should remain the playable game, not a landing page.
- [x] Document the flat information architecture and state visibility rules.
- [x] Document visual non-goals to prevent decorative scope creep.
- [x] Keep Canvas at native 720 by 480 size on desktop and scale down only.
- [x] Add accessible status updates and Canvas fallback text.

## Recommended 1-Hour Workshop Flow

- [ ] 0-10 min: Read `AGENTS.md`, `README.md`, and the file structure.
- [ ] 10-25 min: Inspect `createInitialState()`, constants, and Canvas mounting.
- [ ] 25-40 min: Inspect or modify `movePaddle()`, `updateGame()`, and collision behavior.
- [ ] 40-50 min: Run `node --test tests/game.test.js` and read one test aloud.
- [ ] 50-60 min: Open the browser, run the QA checklist, and discuss extension ideas.

## Safe In-Class Change Ideas

Use these only if the class moves faster than expected.

- [ ] Change brick labels or colors.
- [ ] Change paddle speed.
- [ ] Change ball speed.
- [ ] Change score per brick from 10 to another fixed value.

## Post-Class Extension Ideas

These should stay out of the 1-hour MVP.

- [ ] Add three lives instead of immediate gameover.
- [ ] Add a second level after `Cleared`.
- [ ] Add speed increase after each brick hit.
- [ ] Add sound effects.
- [ ] Add touch controls.
- [ ] Split this complete harness into separate `starter/` and `complete/` workshop variants.
