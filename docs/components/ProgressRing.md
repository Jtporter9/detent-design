# ProgressRing

One share of a goal, as a ring that fills with the number in its middle.

## You provide
- `value` and `max` (100). `label`: what it measures, also its accessible name.
- `size` in px (96). `suffix` ("%"), `format`.

## Rules
- For a goal with an end. For work that is running, use Progress or a Loader.
- One to four in a row, and the same size unless one matters more.

## Motion
Fills once when it comes into view, and glides when the value changes while the digits roll. With reduced motion it jumps.

## Where the idea came from
Activity rings, reduced to one flat stroke. Written from scratch in SVG and CSS, with no chart or animation library and no code copied.
