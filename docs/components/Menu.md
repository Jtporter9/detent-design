# Menu

A list of actions behind one key, with a single highlight that slides from row to row.

## You provide
- `trigger`: one element that accepts `onClick` and ARIA attributes, normally a Button. If it only has an icon, give it an `aria-label`.
- `items`, in order. An action is `{ id, label, icon?, shortcut?, tone?, disabled?, checked?, control?, onSelect? }`. `{ separator: true }` draws a line and `{ heading: "Invoice NF-2041" }` a small title.
- `onSelect(id)` for the whole menu, or `onSelect` on a single item. Both run after the menu has closed, except on a switch row, which stays open.
- `label`: the accessible name of the list. `side`, `align` and `defaultOpen` work as in Popover.

## Rules
- Three to eight actions. Rows start with a verb: "Duplicate", "Send again".
- Put the destructive row last, after a separator, with `tone: "destructive"`. Confirm it in a Dialog if it cannot be undone.
- `checked` turns a row into an on or off choice. To pick one value from many, use a Select.
- `control: "switch"` shows that state as a switch at the end of the row, with room for an icon at the start. Use it for one setting that applies at once. The whole row is the control and the switch is only a drawing. The menu stays open, so the person sees it move.
- A theme switch is one row: label "Dark theme", icon `sun` while light and `moon` while dark. Follow the device until somebody flips it, then remember what they chose.
- `shortcut` only shows the key. You wire it up.
- Say near the menu why a row is disabled. The row cannot be reached, so a tooltip on it would never be read.

## Keyboard
- Enter, Space or Down on the trigger opens it on the first row; Up opens it on the last.
- Up and Down move and wrap, Home and End jump to the ends, and disabled rows are skipped.
- Typing goes to the row that starts with those letters. After a second, the same letter steps to the next match.
- Enter or Space picks. On a switch row they flip it and the menu stays open. Escape closes and returns focus to the trigger. Tab closes and moves on.

## Motion
The highlight moves on `--dt-spring-snap` and can be interrupted. It appears in place on the first row you touch. The panel arrives as in Popover and leaves at once. With reduced motion the highlight jumps.

## Where the idea came from
The sliding highlight is the idea kept from Animate UI. The anatomy is the standard one from shadcn/ui. The look and motion are ours. Keyboard, touch and screen reader behaviour comes from React Aria.
