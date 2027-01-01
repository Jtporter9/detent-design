# IconSwap

An icon that blurs into another when its name changes.

## You provide
- `name`: any icon name. `size`: "sm" for the small one.

## Rules
- For two states of one control: play and pause, copy and copied, menu and close.
- It is hidden from screen readers. Change the button's `aria-label` along with it.

## Motion
200ms. Both icons turn and shrink a little through a short blur, which hides the change of shape. With reduced motion it swaps at once.

## Where the idea came from
One of ten micro-interactions Tanner collected on 28 December 2026 from a TikTok by @charles.unemployed. Written from scratch in CSS and the browser's own animation engine, with no library.
