# ExpandSearch

A search icon that opens into a full search field.

## You provide
- `label`: what is searched, also the accessible name. `placeholder`, `width` (280).
- `side`: "end" when it sits at the right of a bar and opens to the left.
- `value` or `defaultValue`, `onValueChange`, `onSubmit(text)`. `open`, `defaultOpen` and `onOpenChange` to control it.

## Rules
- Where space is tight and search is second in line. If people come to search, show the whole Field.
- It keeps its full width free from the start, so nothing around it moves.
- With text in it, it stays open.

## Keyboard
Enter opens it with the cursor in the field, and then searches. Escape clears the text, and closes when there is none.

## Motion
The field uncovers on `--dt-spring-glide` while the icon stays on the leading edge, then the words fade in. With reduced motion it is simply open.

## Where the idea came from
One of ten micro-interactions Tanner collected on 28 December 2026 from a TikTok by @charles.unemployed. Written from scratch in CSS and the browser's own animation engine, with no library.
