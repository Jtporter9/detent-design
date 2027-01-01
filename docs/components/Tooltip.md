# Tooltip

The name of a control, shown when the pointer rests on it or the keyboard reaches it.

## You provide
- `children`: one element that accepts ARIA attributes, normally a Button.
- `label`: a few words, no full stop. `shortcut`: a key to show beside them.
- `side`: `top` (default) or `bottom`. It flips when there is no room.
- `delay`: the wait before a hover shows it, 300ms by default. Keyboard focus shows it at once.
- `defaultOpen`: for documentation.

## Rules
- An icon-only key still needs its own `aria-label`. The tooltip is added as a description, not as the name, and joins any `aria-describedby` already there.
- Never put anything in it that the person needs: touch screens do not show it. Help for a field belongs in the Field's `hint`.
- No buttons or links inside. For those, use a Popover.
- Do not repeat a label that is already visible.
- It is `inverse` with `inverse-foreground`, `radius-sm`, and flat.

## Keyboard
Tab to the control shows it, leaving the control hides it, and Escape hides it without moving focus. Inside a Dialog, that Escape does not close the Dialog.

## Motion
It arrives over `--dt-dur-pop`, 4px from the control, and leaves at once. The pointer can move onto the tip without closing it. With reduced motion it appears in place.

## Where the idea came from
Standard anatomy from shadcn/ui. Written from scratch. No code from the library.
