# Accordion

A list of questions that open in place while the rows below glide out of the way.

## You provide
- `items`: `[{ id, title, content }]`. `content` is a node.
- `defaultOpen`: an id or a list of ids. `multiple`: lets several stay open; otherwise opening one closes the other.
- `as`: the heading tag around each title (`h3`). Pick the level that fits the page.

## Rules
- Use it for answers most people will not need. If everyone has to read it, leave it open on the page.
- Titles are short and say what is inside. Content is text at `body` size, at most 65 characters wide.
- Rows are flat with `border` hairlines. Do not put them in cards and do not nest accordions.
- Content below the accordion on the page moves at once; only the accordion's own rows glide. Keep it at the end of a section where that matters.

## Keyboard
Tab moves between titles, Enter and Space open and close. Each title is a button with `aria-expanded`; the open panel is a region named by it. Closed content is hidden from everyone, so find-in-page does not see it.

## Motion
The rows below move with a FLIP transform on `--dt-spring-glide` and the panel is wiped in with `clip-path` on the same spring; the plus turns into a minus on `--dt-spring-snap`. No height is animated. A panel that starts open does not animate. With reduced motion everything is simply in place.

## Where the idea came from
The glide is the idea kept from Animate UI's accordion, done with transforms instead of height; the anatomy is from shadcn/ui. Written from scratch, no code copied.
