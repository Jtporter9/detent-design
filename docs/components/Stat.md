# Stat

One figure with its name and what it is compared to. The digits roll when it changes.

## You provide
- `label`: what is counted ("Open invoices"). `value`: a number.
- `format`: `Intl.NumberFormat` options. `prefix` and `suffix`: plain text around the number (`" days"`, with its space).
- `change`: a percentage as a number (12 or -18). `compare`: what it is against ("vs last month").
- `good`: `"up"` or `"down"`, the direction that is good news. It colours the change; leave it out and the change stays neutral.

## Rules
- Never show a change without `compare`.
- More open invoices is not good news: set `good="down"` for things you want less of.
- Three or four in a row at most, with the most important one wider. Do not make them all the same if they do not matter the same.
- The sign carries the direction, so the colour is never alone. No arrows, no icons, no sparkline.
- It is flat. If it leads somewhere, use an interactive Card.

## Motion
Digits roll on `--dt-spring-glide` through SlidingNumber. Nothing counts up on load.

## Where the idea came from
The rolling digits come from this system's SlidingNumber, an idea kept from Animate UI. Written from scratch, no code copied.
