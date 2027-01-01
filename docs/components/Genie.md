# Genie

A card that pours into a button when it is put away, and pours back out when it is opened.

## You provide
- `open`, the card as children, and `target`: a ref to the element it goes into.
- `keepSpace` (true): leave its room on the page while it is away. `onClosed`.

## Rules
- Only when the thing really is in there afterwards: a booking put into "Bookings". That is what the picture promises.
- The target must be on screen, and is best well above or below the card. Beside it, the card shrinks into it instead.
- Keep the card simple. Past about 160 elements it also shrinks, so slow phones do not stutter.
- One on a page, and not for closing a Dialog.

## Keyboard
Focus inside the card goes to the target when it closes, so give the target `tabIndex={-1}` if it cannot take focus.

## Motion
540ms. The card is cut into thin strips that follow a funnel, and the target answers with a small pulse. With reduced motion it is simply gone.

## Where the idea came from
One of ten micro-interactions Tanner collected on 28 December 2026 from a TikTok by @charles.unemployed. Written from scratch in CSS and the browser's own animation engine, with no library.
