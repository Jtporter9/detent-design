# Slider

A thumb on a rail, for a value where near enough is good enough.

## You provide
- `label`, and `value` with `onValueChange`, or `defaultValue` (the middle of the range if you leave it out).
- `min` (0), `max` (100) and `step` (1).
- `format`: `Intl.NumberFormat` options for the figure, and `suffix` for a unit ("%"). Screen readers hear the same formatted value.
- `showValue={false}` hides the figure. `hint` and `disabled` as on a Field. Without `label`, give it an `aria-label`.

## Rules
- Use it when the person wants to feel out a value: a deposit, a budget. For an exact figure use a NumberField.
- Show what the value leads to while it moves, in the `hint` ("$1,680 due up front on a $4,200 project").
- Pick a `step` that matters. A budget in single dollars is noise.
- The fill is `primary` with a `primary-edge` outline and ends under the thumb. Do not add tick marks or a second colour.

## Keyboard
It is a native range input. Arrow keys move by one step, Page Up and Page Down by a larger one, Home and End go to the ends.

## Motion
The thumb and the fill follow the pointer directly, with no easing between hand and value. The thumb squeezes to `press-scale-sm` while held. The figure rolls on `--dt-spring-glide`, and swaps in place under reduced motion.

## Where the idea came from
The physical thumb is the idea kept from Uiverse; the anatomy follows shadcn/ui's Slider. Written from scratch on a native input; no code copied.
