# RadioGroup

One choice from a few, all in view: a list, or a row of cards.

## You provide
- `options`: `[{ value, label, hint?, meta?, disabled? }]`. `meta` sits at the far end of the row, for a price or a count.
- `value` and `onValueChange`, or `defaultValue`.
- `label`: names the group. Without it, pass an `aria-label`.
- `variant`: `list` (default) or `cards`. `columns` sets how many cards share a row; under 560px they stack.

## Rules
- Two to five options. More than that belongs in a Select.
- Start with the most common option picked, unless picking for the person would be wrong.
- Use `cards` when each option needs a line of explanation or a price, such as a plan. Use `list` in a form.
- The picked card is tinted `primary-soft` with a `primary-ink` outline, and its round mark is filled, so colour is not the only sign.
- A disabled option sits flat. Say why in its `hint`.

## Keyboard
The group is one Tab stop: the picked option, or the first one when nothing is picked. Arrow keys move and pick, wrap at the ends and skip disabled options. Space picks the focused option. Left and Right swap in right-to-left pages.

## Motion
Pressing squeezes the mark to `press-scale-sm`, or a whole card to `press-scale`. The dot fades in over `--dt-dur-pop`. Reduced motion swaps the states in place.

## Where the idea came from
A press you can feel is the idea kept from Uiverse; the anatomy follows shadcn/ui's Radio Group. Written from scratch; no code copied.
