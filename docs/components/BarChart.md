# BarChart

Amounts side by side or stacked, as bars that grow from the baseline.

## You provide
- `data`, `x`, `series`, `title`, `text`, `format`, `height`, `reference`, `action`: as in LineChart.
- `stacked`: parts of a total, on top of each other. Positive amounts only.
- `highlight`: with one series, the label of the bar the chart is about. The rest go quiet and that bar shows its number.

## Rules
- Bars always start at zero.
- Three or four series at most. For one list of names and amounts, BarList reads better.
- Put time left to right. Sort anything else by size.
- The table button swaps the drawing for the same numbers in a table, so no value depends on hovering or on colour.

## Keyboard
Tab reaches the plot. Left and Right step through the points, Home and End jump, Escape hides the readout. Each step is read out.

## Motion
Bars grow from the baseline on `--dt-spring-glide`, 28ms apart. Pointing at one dims the others. With reduced motion they are simply there.

## Where the idea came from
Growing bars are common to every chart library; these are drawn in Detent's radius, spacing and springs. Written from scratch in SVG and CSS, with no chart or animation library and no code copied.
