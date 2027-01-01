# Board

Columns of cards that move from one stage to the next.

## You provide
- `columns`: `[{ id, title, limit?, action? }]`, three to five.
- `cards`: `[{ id, column, title, text?, meta?, name? }]`, in order. Keep them in your state.
- `onCardsChange(cards, { id, column, index })`: the whole new list, and what moved.
- `renderCard(card)`, `onCardClick(id)` to open one, usually in a Sheet. `label`, `emptyText`.

## Rules
- For work that moves through stages. For records to compare, use Table.
- Two or three facts on a card. The rest belongs in the Sheet it opens.
- `limit` only warns: the count turns red and says "over". It does not block a drop.
- Give people another way to change the stage inside the card's detail, such as a Select.

## Keyboard
Tab to a card, Space to lift, arrows to move within and across columns, Space to drop, Escape to put it back. Every move is read out.

## Motion
The lifted card follows the pointer, a dashed outline shows where it will land, and the others glide. On touch, hold a card for a moment to lift it; a quick swipe still scrolls. With reduced motion cards jump.

## Where the idea came from
Kanban boards. Written from scratch, no code copied.
