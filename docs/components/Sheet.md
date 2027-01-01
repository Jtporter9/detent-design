# Sheet

A Dialog that comes from an edge of the screen, for a longer form or for details you want next to the page.

## You provide
- Everything a Dialog takes: `open`, `onOpenChange`, `title`, `text`, `children`, `footer`, `dismissible`, `inline`, `closeLabel`.
- `side`: `right` (default), `left` or `bottom`. The sides are physical and do not flip in right-to-left pages.

## Rules
- Use `right` for editing the thing that was pressed, `left` for navigation on small screens, `bottom` for a short list of choices on phones.
- A side sheet is 420px wide and as tall as the screen, less an 8px margin. Its title and footer stay in place while the body scrolls.
- A bottom sheet is as tall as its content and up to 640px wide.
- One or two fields fit in a Popover. One yes or no question belongs in a Dialog.
- `size` changes the width of the `inline` panel only.

## Keyboard
The same as Dialog: focus goes in and comes back, Tab stays inside, Escape closes, and an open layer inside takes the first Escape.

## Motion
The panel travels 32px from its own edge on `--dt-spring-glide` while it fades in. Leaving goes back the same way over `--dt-dur-pop`. With reduced motion it appears and goes at once.

## Where the idea came from
Standard anatomy from shadcn/ui. Written from scratch: it is the Dialog with another starting edge. No code from the library.
