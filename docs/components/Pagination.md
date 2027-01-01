# Pagination

Numbered keys for a list split into pages. The page you are on is filled and outlined, as in the Dock.

## You provide
- `page` (from 1), `count` (how many pages) and `onPageChange(page)`. You hold the state.
- `label`: the accessible name ("Invoice pages").

## Rules
- Up to seven pages are all shown. Beyond that there are always seven cells: first, last, the pages around this one, and a gap where some are left out. The next key does not move while you page through.
- Say what is on the page beside it: "Invoices 126 to 150 of 288".
- Previous and next sit flat and do nothing at the ends. They keep focus, so the keyboard is not thrown back to the top.
- Do not use it for steps in a flow: that is the Stepper.

## Keyboard
Every key is a Tab stop, Enter and Space press it. The current page carries `aria-current="page"`.

## Motion
Keys squeeze to `press-scale` in 90ms and spring back. The newly current key fills in place.

## Where the idea came from
The anatomy is from shadcn/ui. Written from scratch, no code copied.
