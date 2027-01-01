# Pricing

Plans side by side in one panel, with prices that roll when the billing period changes.

## You provide
- `plans`: `[{ name, text, price, features, featured?, note?, per?, actionLabel?, href?, onSelect?, action? }]`, two to four. `price` is a number, a word such as "Ask us", or one number per period: `{ month: 48, year: 40 }`.
- `periods`: `[{ value, label, per, note? }]`. `currency` ("USD"), `locale`.
- `compare`: `[{ label, values }]`, one value per plan: true, false or a few words. `footnote`.
- `headAs`: "h2" by default. Any other prop goes on the section, such as `id` for a link target.

## Rules
- One `featured` plan at most. It gets the tint and the only filled button.
- `note` must be true. "Our suggestion" is fine; "Most popular" only if it is.
- Show the price people pay. If yearly is billed at once, the period's `note` says so. Taxes and fees go in `footnote`.
- Start each longer list with "Everything in" the plan before it.

## Keyboard
Arrows switch the period. The comparison scrolls sideways when it does not fit and can be focused.

## Motion
Only the prices move, on SlidingNumber. With reduced motion they change at once.

## Where the idea came from
Rolling prices are an Animate UI idea; the shared panel replaces the usual row of floating cards. Written from scratch, no code copied.
