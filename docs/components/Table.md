# Table

Rows you can sort and pick. When the order changes, each row travels to its new place so you can follow it.

## You provide
- `columns`: `[{ key, label, render?, align?, sortable?, sortValue? }]`. `align: "end"` for figures. `render(row)` for a Badge, an Avatar or a formatted amount; give such a column `sortValue(row)` if the raw value does not sort well.
- `rows`: a list of objects, and `rowKey`, the field that names each one (`id`).
- `caption`: what the table holds ("March invoices"). Read by screen readers, not shown.
- `defaultSort`: `{ key, dir: "asc" | "desc" }`.
- `selectable`, with `selected` and `onSelectedChange(keys)`, or `defaultSelected`.
- `emptyText`: one line for when there are no rows.

## Rules
- The first column names the row: it is the row header, and its raw value is the label of the row's checkbox. Make it text.
- Numbers sort as numbers, the rest as text that understands digits ("INV-9" before "INV-10"). Blank values stay at the end both ways. Store dates as `2026-03-04` and format them in `render`.
- One figure format per column, aligned to the end.
- It is a flat surface: do not put it in a Card. A wide table scrolls sideways inside its own frame.
- It sorts the rows it is given. Page and filter them yourself, with Pagination below.

## Keyboard
The frame takes focus so arrow keys can scroll it. Column names are buttons: Enter sorts up, then down, and `aria-sort` says which. Each checkbox is a Tab stop; the one in the head shows `"mixed"` when some rows are picked.

## Motion
Rows move with a FLIP transform on `--dt-spring-glide`; the arrow turns on `--dt-spring-snap`. Row colour changes in 90ms. With reduced motion rows are simply in their new order.

## Where the idea came from
Rows that travel when reordered are the idea kept from Animate UI; the anatomy is from shadcn/ui. Written from scratch, no code copied.
