# Sparkline

A tiny line that shows the direction of a number, sized to sit in a table row or beside a figure.

## You provide
- `values`: 5 to 30 numbers in order. `label`: what it shows, for screen readers.
- `width` (96), `height` (28), `area`, `color`.

## Rules
- Always beside the number it explains. It has no axis and cannot be read on its own.
- In a set, each line has its own scale: they compare direction, not size.
- Do not add one to a card to fill it.

## Motion
Draws once when it comes into view. With reduced motion it is simply there.

## Where the idea came from
Edward Tufte named and described sparklines. Written from scratch in SVG and CSS, with no chart or animation library and no code copied.
