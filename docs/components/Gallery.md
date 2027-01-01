# Gallery

Photos in even rows that keep their own shape, and a viewer that opens from the one you pick.

## You provide
- `items`: `[{ src, alt, ratio, full?, caption?, id?, media? }]`. `ratio` is width divided by height (1.5 for a normal landscape). `full` is a larger file for the viewer.
- `rowHeight` (220): about how tall a row is. `title`, `text`. `headAs`: "h2" by default. Any other prop goes on the section, such as `id` for a link target.

## Rules
- Give the right `ratio`, or the photo is cropped. It also holds the space while photos load.
- Write `alt` for what is in the photo. The viewer announces which one you are on.
- Six to twenty. Past that, group them.
- Small files in the rows, about 800px wide, and the large ones in `full`.

## Keyboard
Enter opens a photo. Left and Right move, Escape closes and puts you back on the photo you were looking at. On touch, swipe.

## Motion
The photo grows out of its place and shrinks back into it. Next and previous slide a little. With reduced motion they switch at once.

## Where the idea came from
Shared-element zoom is an Animate UI and Motion idea, here with the browser's own animation and dialog. Written from scratch, no code copied.
