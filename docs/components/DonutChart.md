# DonutChart

How one total splits into a few parts, with the total in the middle.

## You provide
- `parts`: `[{ label, value, color? }]`, two to five, largest first.
- `title`, `text`, `format`. `totalLabel`: the word under the total. `total`: your own text in the middle. `size` (176).

## Rules
- Five parts at most; fold the rest into "Other". To compare parts closely, use BarList.
- The parts must add up to the whole.
- The list beside the ring carries every name and share, so colour is never the only key. The table button swaps the drawing for the same numbers in a table, so no value depends on hovering or on colour.

## Keyboard
Nothing inside takes focus but the table button. The list already shows what pointing at a part shows, apart from its amount, which is in the table.

## Motion
The parts sweep out from the top together, once. Pointing at a part or its row dims the rest. With reduced motion they are simply there.

## Where the idea came from
The donut is a standard form. Written from scratch in SVG and CSS, with no chart or animation library and no code copied.
