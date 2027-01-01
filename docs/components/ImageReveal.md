# ImageReveal

Uncovers a photo from one edge as you reach it, while the photo settles into its frame.

## You provide
- `src` and `alt`, or any element as children. `ratio` ("3 / 2") holds the space, so nothing jumps.
- `from`: "bottom" (default), "top", "left" or "right". `caption`.

## Rules
- For photographs that deserve a look: a case study, a portfolio. Not for logos or thumbnails.
- One direction per page. Three in a row is plenty.
- Never on the first picture of a page; that one should load at once.

## Motion
`clip-path` and a scale from 1.08, 700ms, once. With reduced motion the photo is simply there.

## Where the idea came from
Clip reveals are in Vengeance UI and Uilora demos. Written from scratch in SVG and CSS, with no chart or animation library and no code copied.
