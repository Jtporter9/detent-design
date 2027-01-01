# EdgeGlow

A soft light around a card or the whole screen while something is listening or working.

## You provide
- `active`: on only while it is true. `children`: what it surrounds. `radius`: match the corners of what is inside.
- `fullscreen`: hug the edges of the window instead. `hue`: one of the accent names, for a brand color.
- `level`: 0 to 1, such as microphone loudness. The light follows it instead of breathing.

## Rules
- The one place Detent allows a glow, because it means something: "I am listening" or "I am working on it". Never as decoration, on hover, or left on.
- One hue, one at a time on screen.
- It is silent to screen readers, so say the state in words beside it, for example with TextMorph and `live`.

## Motion
Breathes every 1.4 seconds and turns slowly around a card. Full screen it only breathes, which keeps phones cool. With reduced motion it is a still, soft edge.

## Where the idea came from
One of ten micro-interactions Tanner collected on 28 December 2026 from a TikTok by @charles.unemployed. Written from scratch in CSS and the browser's own animation engine, with no library.
