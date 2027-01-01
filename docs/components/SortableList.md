# SortableList

A list people can put in their own order by dragging, by touch or with the keyboard.

## You provide
- `items`: `[{ id, label, text?, name?, end? }]`, and `onItemsChange(items)` with the new order. Keep the list in your state.
- `renderItem(item)` for your own row. `end`: something at the far side, such as a Switch. `name`: a plain name when `label` is not text.
- `label`: the accessible name of the list.

## Rules
- Only when order matters to the person. Offer it on lists up to about thirty.
- The grip is the only part that drags, so the rest can hold controls.
- Save on drop, and say so with a Toast if saving can fail.

## Keyboard
Focus a grip and press Space to lift, Up and Down to move, Space to drop, Escape to put it back. Every move is read out.

## Motion
The lifted row follows the pointer and the others glide out of its way on `--dt-spring-glide`. With reduced motion they jump.

## Where the idea came from
Animate UI and Vengeance UI both show springy reordering. Written from scratch, no code copied.
