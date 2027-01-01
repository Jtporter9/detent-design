# Checkbox

A small box that squeezes when pressed as the check is wiped in.

## You provide
- `checked`: `true`, `false` or `"mixed"`, with `onCheckedChange`; or `defaultChecked`.
- `label` and optional `hint`. Passing `label` makes the whole row the click target.
- `disabled`. Without `label`, give it an `aria-label`.

## Rules
- Use it for choices that are saved later, and for picking several from a list.
- A parent box over a group shows `"mixed"` when some are picked; pressing it picks all.
- Checked is `primary` with the mark in `on-primary`. Do not use a checkbox as a decorative bullet.

## Motion
The box squeezes to `press-scale-sm` (0.92) while held and springs back. The check is revealed left to right by two opposing transforms over `--dt-dur-pop` (150ms), so only `transform` moves.

## Where the idea came from
The drawn check is the idea kept from Animate UI's Checkbox, done here as a transform wipe instead of a stroke animation.
