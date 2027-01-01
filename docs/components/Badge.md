# Badge

A short, quiet label for a state or a count.

## You provide
- `children`: one to three words.
- `tone`: `neutral` (default), `outline`, `primary`, `success`, `warning`, `destructive`.
- `hue`: one of the eleven accents, shown as a tint, to tell categories apart (`hue="mulberry"`). It replaces `tone`.
- `live`: adds a dot that pings. Only for something that is happening right now.

## Rules
- Status tones always carry a word ("Paid", "Payment failed"); the colour only backs it up.
- `primary` is the one solid badge. Use it at most once in a view, for the thing that is new.
- No badge above a heading, no version pills in a hero, no all-caps.
- If a client accent sits close to a status hue, keep the accent for the solid badge and statuses for the tinted ones.

## Motion
None, except the `live` dot, which stops under reduced motion.
