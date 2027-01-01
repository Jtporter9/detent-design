# Breadcrumbs

The trail from the top level to this page, with the middle folded away when it gets long.

## You provide
- `items`: `[{ id, label, href? }]`, top level first, this page last. The last one is plain text.
- `max`: how many cells to show before folding (4, never fewer than 3). The first page and the last `max - 2` stay; the rest go behind a button with three dots.
- `onSelect(id, event)` for client-side routing; `event.preventDefault()` stops the page load.
- `label`: the accessible name ("Breadcrumb").

## Rules
- Use it when pages sit three or more levels deep. Two levels need only a link back.
- Labels are the page titles, in the same words. The trail shows where the page lives, not where the person has been.
- It wraps on narrow screens. Lower `max` to 3 on phones.

## Keyboard
Every crumb is a Tab stop except the current page. The three dots open a Menu: arrows move, Enter goes there, Escape closes and returns focus.

## Motion
Hover colour only, over `--dt-dur-press`.

## Where the idea came from
The anatomy, folded middle included, is from shadcn/ui. Written from scratch, no code copied.
