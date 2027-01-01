# LabelRows

Short facts in rows: a label, then the words right beside it. For plans, schedules and details inside a message or a card.

## You provide
- `items`: `[{ label, text, id? }]`. A row without a `label` takes the whole width.
- `label`: what the list is, read by screen readers ("Plan for Saturday").

## Rules
- Labels are one to three words: a time, a day, a place. Anything longer than 42% of the width wraps.
- Both columns start at the left. Do not push the words to the far edge: on a wide screen the eye loses the row.
- Lines go between rows only. Do not add one above the first or below the last.
- Two to eight rows. To sort, select or compare, use a Table.

## Motion
None.

## Where the idea came from
Drawn for this system after a group chat needed plans people could scan. In a browser without CSS subgrid each label sits above its words.
