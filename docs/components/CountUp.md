# CountUp

A figure whose digits roll up from zero when it comes into view.

## You provide
- `value`, and `format`, `prefix`, `suffix`, `locale` as in SlidingNumber.

## Rules
- Up to four on a page, for figures the client can prove. Never invent one to fill a row.
- For a number that changes while people watch, use SlidingNumber.

## Motion
The digits roll once in `--dt-dur-hero`. Screen readers get the final number straight away. With reduced motion it is simply there.

## Where the idea came from
The idea is Animate UI's sliding number and countless landing pages; it reuses Detent's SlidingNumber. Written from scratch in SVG and CSS, with no chart or animation library and no code copied.
