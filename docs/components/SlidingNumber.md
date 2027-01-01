# SlidingNumber

A number whose digits roll to their new value.

## You provide
- `value`: a number.
- `format`: `Intl.NumberFormat` options, for example `{ style: "currency", currency: "USD", maximumFractionDigits: 0 }`. `locale` if not the browser's.
- `prefix`, `suffix`: static text around it ("%").
- The type size comes from the parent: put it in a `figure` or `body` text style.

## Rules
- Use it for a figure that changes while the person watches: a total, a count, a progress percent.
- A stat says what it compares to ("+12% vs last month"). Do not roll numbers on page load for effect.
- Figures are tabular, so columns line up and the width does not twitch.
- Screen readers get the plain formatted value; the rolling digits are hidden from them.

## Motion
Each digit column rolls on `--dt-spring-glide` (stiffness 300, damping 30). Only digits that change move, and they blur a little on the way, more for a longer roll. New columns fade in. Reduced motion swaps the value in place.

## Where the idea came from
The idea kept from Animate UI's Sliding Number. Written from scratch as ten stacked digits and one transform.
