# Avatar

A person as a small square: their picture, or their initials on a full hue. Ships with `AvatarGroup`.

## You provide
- `name`: always. It gives the initials, the accessible name and, unless you set `hue`, the colour. The same name always gets the same colour.
- `src`: a picture. If it does not load, the initials take its place.
- `hue`: one of `navy`, `cobalt`, `slate`, `teal`, `pine`, `olive`, `ochre`, `clay`, `mulberry`, `crimson`, `graphite`.
- `size`: `sm` 28px, `md` 40px, `lg` 56px.
- `AvatarGroup` takes `people` (a list of Avatar props), `max` (4), `size` and `label`. The rest become "+3".

## Rules
- The colour tells people apart. It never means a role or a status.
- Corners are the control corners. No circles, no status dots, no outlines.
- Where the name is written beside it, pass `aria-hidden` so it is not read twice.
- An Avatar is flat. To make one open something, put it inside a Button.

## Motion
None.

## Where the idea came from
The anatomy, picture with a fallback, is from shadcn/ui. Written from scratch, no code copied.
