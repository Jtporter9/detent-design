# ArcMove

Something that travels on a curve when it changes place, instead of in a straight line.

## You provide
- `children`: the thing that moves. `id`: a name that stays the same. Take it out of one parent and put it in another in the same update, and it flies between them.
- `place`: when it stays in the same parent, change this at the same time as its position.
- `bend` (0.28): how far the curve bows out. `tilt` (8): degrees it leans on the way. `onArrive`.

## Rules
- For one small thing the person is following: a booking landing in its slot, an item going to a cart.
- One at a time, and only when the start and the end are both on screen.
- A parent with `overflow: hidden` cuts it off on the way.
- For rows changing order, use SortableList or Table. They glide straight, which is easier to follow in a list.

## Motion
380 to 700ms by distance, with a slight lean that is gone on landing. If it is moved again on the way, it leaves from where it is. With reduced motion it is simply in its new place.

## Where the idea came from
One of ten micro-interactions Tanner collected on 28 December 2026 from a TikTok by @charles.unemployed. Written from scratch in CSS and the browser's own animation engine, with no library.
