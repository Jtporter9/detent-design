# NumberField

A number you can type, with a key on each side to nudge it.

## You provide
- `label`, and `value` with `onValueChange`, or `defaultValue` (0).
- `min`, `max` and `step` (1). The decimals in `step` set how many the value keeps: a step of 0.25 keeps two.
- `hint` and `disabled`. Other input attributes, such as `name` or `aria-label`, go to the input.

## Rules
- Use it for small counts and exact amounts: hours, seats, a rate. For a rough value use a Slider.
- Put the limit in the `hint` ("Up to 80 a week"). A key at its limit goes flat.
- Typing is never interrupted. The value is read, rounded and brought inside the limits when the person leaves the field or presses Enter. Text that is not a number goes back to the last value.
- "1,200" is read as twelve hundred and "1,5" as one and a half.
- The input takes typing; the two keys beside it take presses. All three share one height.

## Keyboard
The input is the only Tab stop. Up and Down change the value by one step. Enter settles what you typed. The side keys are for the pointer.

## Motion
Pressing a key squeezes it to `press-scale`. Holding it repeats after 400ms, every 70ms, and stops on release or at the limit. The figure changes in place, because rolling digits would fight with typing.

## Where the idea came from
The paired keys are the physical control idea kept from Uiverse; the field follows shadcn/ui's Input. Written from scratch; no code copied.
