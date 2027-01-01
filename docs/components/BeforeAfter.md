# BeforeAfter

Two pictures of the same view with a handle to wipe between them.

## You provide
- `before` and `after`: image addresses or elements, shot from the same spot at the same size.
- `beforeLabel`, `afterLabel`, `label` (the accessible name: say what is compared), `caption`, `ratio` ("3 / 2"), `defaultValue` (50).

## Rules
- Same angle, same crop, same light where you can. A brighter "after" alone is not honest work.
- One or two on a page. For a set, use Gallery.
- Say in `caption` what changed, for people who cannot see it.

## Keyboard
Arrows move the handle in steps of five, Home and End go to the ends.

## Motion
The first time it is in view the handle glides from the side to the middle, which shows that it moves. While dragging it follows the finger exactly. With reduced motion it starts in the middle.

## Where the idea came from
Compare sliders are in Vengeance UI, Forge UI and many others. Written from scratch, no code copied.
