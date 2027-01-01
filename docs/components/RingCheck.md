# RingCheck

A loading ring that fills, squares off and becomes a checked box.

## You provide
- `state`: "idle", "loading" or "done". `value`: 0 to 1 when you know the progress; without it the ring spins.
- `label` ("Working") and `doneLabel` ("Done"): read out. `size` (40).

## Rules
- For the moment that matters: booked, sent, paid. For everyday saving, Button's own states are enough.
- Show "done" only when it is. If it fails, take the ring away and show an Alert.
- Put the words beside it. The mark alone does not say what was finished.

## Motion
The ring closes, its corners tighten, the fill pops on `--dt-spring-pop` and the check is drawn, about 600ms in all. With reduced motion the check fades in, and a spinning ring pulses instead.

## Where the idea came from
One of ten micro-interactions Tanner collected on 28 December 2026 from a TikTok by @charles.unemployed. Written from scratch in CSS and the browser's own animation engine, with no library.
