# Tabs

A quiet track of tabs with one highlight that slides to the tab you pick.

## You provide
- `items`: `[{ value, label, content?, icon?, disabled? }]`. Two to five tabs; labels of one or two words.
- `value` and `onValueChange` to control it, or `defaultValue` to let it run itself.
- `label`: the accessible name of the tab list ("Project sections").
- Leave `content` out to use it as a segmented control and render the view yourself.

## Rules
- Tabs switch views of one thing. For moving between pages use the Dock or plain links.
- The track is `muted`; the highlight is `card` with an `input` outline, and both are flat. Do not recolour the highlight with `primary`.
- More than five tabs, or labels that wrap: use a select or a side list.

## Keyboard
Left and Right move and select, Home and End jump to the ends, Tab moves into the panel. The focus ring is `ring`, 2px, instant.

## Motion
The highlight moves with a FLIP transform on `--dt-spring-snap` (stiffness 900, damping 54) and can be interrupted mid-slide. The panel fades and rises 6px over `--dt-dur-move`. With reduced motion it jumps to place.

## Where the idea came from
The sliding highlight is the idea kept from Animate UI's animated Tabs. Written from scratch on plain React and CSS.
