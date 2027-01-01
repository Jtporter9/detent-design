# TextMorph

A word that turns into the next one: letters they share slide over, the rest blur in and out.

## You provide
- `text`: change it and it morphs. `as`: "span". `live`: read each change out, for a status.

## Rules
- One to three short words: a status, a plan name, a button label. For a sentence, use KineticText or nothing.
- It stays on one line. Leave room for the longest word, because what follows it moves at once.
- Hold each word for at least a second.

## Motion
Shared letters glide for 420ms on `--dt-spring-glide`, old ones leave upward in 180ms and new ones rise in. With reduced motion the whole word fades.

## Where the idea came from
One of ten micro-interactions Tanner collected on 28 December 2026 from a TikTok by @charles.unemployed. Written from scratch in CSS and the browser's own animation engine, with no library.
