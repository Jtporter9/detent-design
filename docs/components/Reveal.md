# Reveal

Eases its content in the first time it loads or scrolls into view, all at once or one item after another.

## You provide
- The content. `effect`: "rise" (default), "fade", "slide" or "scale".
- `stagger`: each direct child arrives 50ms after the last, five steps at most. Children must accept `style`.
- `as` ("div"), `delay` in ms, `amount`: how much must be in view (0.2), `once` (true).

## Rules
- One or two per page. If every section rises, none of them says anything.
- Never on the headline, the main button or anything needed at once.
- Never on a list that updates; Table and Toaster already move their own rows.
- Content is visible without script, in print and with reduced motion.

## Motion
Opacity and transform on `--dt-spring-glide`, 420ms. Plays once.

## Where the idea came from
Scroll reveals are in Animate UI, Vengeance UI and most motion libraries; this one is an IntersectionObserver and one keyframe. Written from scratch in SVG and CSS, with no chart or animation library and no code copied.
