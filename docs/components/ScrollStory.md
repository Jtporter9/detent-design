# ScrollStory

A picture that stays pinned and changes while the steps beside it scroll past.

## You provide
- `steps`: `[{ id?, title, text, media, action? }]`, three to six. `media` is an image or any element, filling the frame.
- `side`: "start" (default) or "end" for the pinned picture.
- Sizes through CSS variables on it: `--dt-story-top` (20vh), `--dt-story-height` (60vh), `--dt-story-step` (80vh).

## Rules
- One per page. It is the page's staged moment, so nothing else there should be.
- Each step must make sense without its picture: pictures are hidden from screen readers.
- It never takes over the scroll wheel. The page always moves at the reader's own speed.
- No parent may clip it with `overflow: hidden`, or the picture cannot pin. Use `overflow: clip`.
- On phones the picture pins to the top and the steps pass below it.

## Motion
The picture swaps with a short rise and fade, and the line beside the steps grows on `--dt-spring-glide`. With reduced motion the picture just changes.

## Where the idea came from
Pinned scroll stories appear in Forge UI and Uilora demos and in editorial pages; this one is position: sticky and one scroll reader. Written from scratch in SVG and CSS, with no chart or animation library and no code copied.
