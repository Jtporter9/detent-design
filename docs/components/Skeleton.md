# Skeleton

Grey bars in the shape of what is coming, for the first load of a page.

## You provide
- `variant`: `text` (default), `row` (a tile with two lines) or `card` (a surface with a title and lines).
- `lines` for text and card (3), `rows` for row (3).
- `label`: what is loading, read by screen readers ("Loading the team").

## Rules
- Match the shape and the count of what will replace it, so nothing jumps.
- For content that takes about a second or more. Shorter than that, show nothing. For work the person started, use a Button `action` or a Loader.
- Swap it for the content in one go. Do not fade rows in one by one.
- Two or three on a page at most, and one `label` that says something: give the others a plain name too.

## Motion
Each bar dims and returns over 1.4s, a tenth of a second after the one before. Opacity only, no shimmer. It is a wait, so like the Loader it is allowed to loop. With reduced motion the bars are still.

## Where the idea came from
The anatomy is from shadcn/ui. Written from scratch, no code copied.
