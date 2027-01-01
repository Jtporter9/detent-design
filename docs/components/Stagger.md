# Stagger

A small group that fans out one by one when it opens and folds away in reverse.

## You provide
- `open`, and the items as children. Each must accept `style`.
- `from`: "bottom", "top", "left" or "right". `start`: "last" when the last item is nearest the button. `step` (45ms).
- `appear`: also play on first load. `onClosed`: after the last one has gone.

## Rules
- Three to eight items. The whole fan never takes more than 260ms plus one item, however many there are.
- For something the person opens. For a section reached by scrolling, use Reveal with `stagger`.
- Put `aria-expanded` on the button that opens it.

## Motion
Each item springs in from a slight turn on `--dt-spring-pop`. Closing runs backwards and faster, and nothing in it can be pressed meanwhile. With reduced motion they appear together.

## Where the idea came from
One of ten micro-interactions Tanner collected on 28 December 2026 from a TikTok by @charles.unemployed. Written from scratch in CSS and the browser's own animation engine, with no library.
