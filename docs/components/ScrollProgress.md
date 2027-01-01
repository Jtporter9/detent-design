# ScrollProgress

A thin bar along the top that fills as the page is read.

## You provide
- Nothing for a page: place it once, first in the body.
- `contained`: put it first inside a scrolling box and it follows that box.

## Rules
- For long reading: articles, case studies, terms. Not for a home page or an app.
- One per page. It is decoration for sighted readers and hidden from screen readers.

## Motion
Runs on CSS scroll timelines, off the main thread. Older browsers fall back to a small scroll listener. It only moves when you scroll, so it stays on with reduced motion.

## Where the idea came from
Reading bars are a common pattern, also in Animate UI. Written from scratch in SVG and CSS, with no chart or animation library and no code copied.
