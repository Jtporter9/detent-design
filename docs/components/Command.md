# Command

A search box over a list of actions and pages, for people who would rather type than look.

## You provide
- `items`: `[{ id, label, group?, icon?, shortcut?, keywords?, onSelect? }]`. Items with the same `group` sit together under its name, in the order given.
- `onSelect(id)` for the whole list, or `onSelect` on a single item.
- `keywords`: other words people might type, separated by spaces ("overdue late chase").
- `label`, `placeholder` and `emptyText`. The last is shown when nothing matches: "Nothing matches that".
- `autoFocus`: for a palette the person has just opened. Leave it off when the Command sits in a page.

## Rules
- To make a palette, put it in a Dialog and close the Dialog in `onSelect`. The shortcut that opens it is yours to add.
- Every action here must also exist somewhere visible.
- The search matches every typed word anywhere in the label, the group and the keywords. It does not guess at spelling.
- The rows are plain until the highlight is on them.
- Up to about fifty items. For more, search on the server.

## Keyboard
Focus stays in the field. Up and Down move the highlight and wrap, Enter runs the highlighted row, and typing goes back to the first match. Home and End move the text cursor. The number of results is announced.

## Motion
The highlight moves on `--dt-spring-snap`, the same one as in Menu. Rows appear and go at once, so typing never waits. With reduced motion the highlight jumps.

## Where the idea came from
The sliding highlight is the idea kept from Animate UI. The anatomy is the standard one from shadcn/ui. Written from scratch, including the matching; no code from either.
