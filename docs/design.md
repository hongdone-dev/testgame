# Design

## Design Review Decision

The current direction is design-appropriate for a 1-hour Codex vibe-coding workshop. Keep the first screen as the game itself, not a landing page or lesson page.

Initial design score: 7/10. The core composition is right, but the plan needed clearer decisions for state visibility, fixed-format Canvas sizing, accessibility, and what visual polish should remain out of scope. After this review, the target score is 8.5/10 for the MVP plan.

## Screen Composition

The first screen is the playable game. There is no landing page.

- Header: workshop label, game title, score, status, start/restart button
- Main area: 720 by 480 Canvas scaled responsively
- Overlay states: Ready, Game Over, Cleared

Information architecture is intentionally flat:

```text
Workshop label + title
Score + status + start/restart action
Canvas game board
```

Do not add secondary panels, instruction cards, marketing copy, or lesson content to the game screen. Those belong in `README.md` and `docs/`.

## UX

The game starts in `Ready`. The player starts with the button or Space. During play, the player moves the paddle with left/right arrow keys or A/D. If the ball drops below the canvas, the game enters `Game Over`. If every brick is removed, the game enters `Cleared`. Starting again resets score, bricks, ball, and paddle.

The UI stays intentionally small. The educational content lives in the docs, not inside the game screen.

The status should always be visible in two places:

- HUD status text for the surrounding page
- Canvas overlay for non-playing states

The button label is stateful:

- `Start` in `Ready`
- `Restart` after play begins or after an end state

## Visual Direction

The visual style should feel like a polished workshop tool rather than a marketing page.

- Warm paper page background
- Dark game canvas for contrast
- Bright brick colors across gold, red, blue, green, violet, and orange
- Rounded corners kept modest
- Clear score and status HUD
- SDS/Codex training theme shown through title and brick labels

Avoid decorative flourishes that distract from the training goal:

- No hero section
- No nested UI cards
- No decorative blobs or SVG illustrations
- No extra sidebars
- No stock imagery

## Canvas Elements

- Bricks use labels: `HTML`, `CSS`, `JS`, `Codex`, `gstack`, `Superpowers`
- Paddle is a simple light bar near the bottom
- Ball is a high-contrast yellow circle
- Non-playing overlays dim the board and show the current state

## Responsive Behavior

The Canvas keeps a 3:2 aspect ratio and scales down on smaller screens. The header stacks vertically on narrow viewports so HUD items do not overlap.

The Canvas should not scale above its native 720 by 480 drawing size on desktop. Scaling down is fine; scaling up makes the pixel-rendered game feel soft and undermines the polished workshop-tool feel.

At narrow widths:

- Header stacks above the board
- HUD items wrap naturally
- Button remains at least 88px wide
- Canvas remains fully visible without horizontal scrolling

## Accessibility

- The status text uses `aria-live="polite"` so screen readers can hear state changes.
- The Canvas includes fallback text for browsers that cannot render Canvas.
- Focus outlines remain visible for keyboard users.
- Color is not the only state signal; `Ready`, `Playing`, `Game Over`, and `Cleared` are written as text.

## NOT In Scope

- Animated menus
- Sound or music controls
- Touch-specific mobile UI
- Alternative themes
- Detailed keyboard shortcut text in the game screen
- Screen-reader playable mode

## What Already Exists

- `src/index.html` already has the correct basic IA: title, HUD, action, Canvas.
- `src/style.css` already uses modest radii, a dark board, and bright brick colors.
- `src/game.js` already renders non-playing overlays for `Ready`, `Game Over`, and `Cleared`.
