# Design

## Screen Composition

The first screen is the playable game. There is no landing page.

- Header: workshop label, game title, score, status, start/restart button
- Main area: 720 by 480 Canvas scaled responsively
- Overlay states: Ready, Game Over, Cleared

## UX

The game starts in `Ready`. The player starts with the button or Space. During play, the player moves the paddle with left/right arrow keys or A/D. If the ball drops below the canvas, the game enters `Game Over`. If every brick is removed, the game enters `Cleared`. Starting again resets score, bricks, ball, and paddle.

The UI stays intentionally small. The educational content lives in the docs, not inside the game screen.

## Visual Direction

The visual style should feel like a polished workshop tool rather than a marketing page.

- Warm paper page background
- Dark game canvas for contrast
- Bright brick colors across gold, red, blue, green, violet, and orange
- Rounded corners kept modest
- Clear score and status HUD
- SDS/Codex training theme shown through title and brick labels

## Canvas Elements

- Bricks use labels: `HTML`, `CSS`, `JS`, `Codex`, `gstack`, `Superpowers`
- Paddle is a simple light bar near the bottom
- Ball is a high-contrast yellow circle
- Non-playing overlays dim the board and show the current state

## Responsive Behavior

The Canvas keeps a 3:2 aspect ratio and scales down on smaller screens. The header stacks vertically on narrow viewports so HUD items do not overlap.
