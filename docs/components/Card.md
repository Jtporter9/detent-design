# Card

A surface for one thing. When it leads somewhere, it lifts slightly and leans toward the pointer.

## You provide
- `title`, `text`, `meta`: the three lines most cards need. Or `children` for anything else.
- `href` (renders a link) or `onClick` (renders a button) to make it interactive.

## Rules
- A card that does nothing stays flat: `card` fill, `border` hairline, `radius-lg`, `space-6` padding, `shadow-sm` in the light theme only.
- Never put a card inside a card. Inside a card, corners are `radius-md` or smaller (14 minus padding, floor of 4).
- One interactive card is one target. Do not put buttons inside a card that is itself a link.
- Do not scale a card on hover.

## Motion
On hover or keyboard focus the face lifts 2px and shifts up to 2px sideways toward the pointer, and its outline firms up. Pressing sets it back down in 90ms. Mouse only; touch gets the press. With reduced motion there is no lean.

## Where the idea came from
The pointer-aware card is the idea kept from Vengeance UI's cursor card. The spotlight glow was left behind.
