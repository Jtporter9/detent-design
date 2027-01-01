# BarList

A ranked list of names and amounts, each with a thin bar.

## You provide
- `items`: `[{ label, value, id?, href? }]`. `onSelect(id)` makes rows buttons, `href` makes them links.
- `title`, `text`, `format`. `sorted`: largest first (true). `max`: the amount a full bar stands for, by default the largest.

## Rules
- Three to ten rows. Fold the rest into "Other".
- One colour. The names tell rows apart.
- Use it beside one main chart, not as a second one of the same size.

## Keyboard
Only rows with an action take focus. Enter opens them.

## Motion
Bars slide out from the start edge once, then glide when a value changes. With reduced motion they jump.

## Where the idea came from
A list with bars is a long-standing dashboard form. Written from scratch in SVG and CSS, with no chart or animation library and no code copied.
