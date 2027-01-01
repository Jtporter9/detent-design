# LineChart

How one to four things change over time, as lines that draw themselves in once.

## You provide
- `data`: one object per point, in order. `x`: the key of its label ("label"). `null` leaves a gap in the line.
- `series`: `[{ key, label, color? }]`, in a fixed order. One series takes the accent, more take `chart-1` to `chart-6`.
- `title`, `text`: say what is plotted and the unit. `format`: a function, or `Intl.NumberFormat` options such as `{ style: 'currency', currency: 'USD' }`.
- `area`: a light wash under one or two lines. `reference`: `{ value, label }` for a goal or limit. `min`: where the axis starts (0), or "auto". `height` (240). `action`: one control in the corner.

## Rules
- Four lines at most. Past that, draw several small charts.
- One scale. Two measures with different units are two charts, never a second axis.
- Keep a series in the same place in the list on every chart, so it keeps its colour.
- Use "auto" only when the change matters more than the size, and say so in `text`.
- The table button swaps the drawing for the same numbers in a table, so no value depends on hovering or on colour.

## Keyboard
Tab reaches the plot. Left and Right step through the points, Home and End jump, Escape hides the readout. Each step is read out.

## Motion
The first time a third of the chart is in view, each line draws from left to right in `--dt-dur-hero` and its end point follows. New data does not replay it. With reduced motion it is simply there.

## Where the idea came from
Charts that draw in are common to every library we looked at; the shape, colours and readout are Detent's own. Written from scratch in SVG and CSS, with no chart or animation library and no code copied.
