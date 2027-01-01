# Popover

A small panel that opens beside the control it belongs to and leaves the page usable.

## You provide
- `trigger`: one element that accepts `onClick` and ARIA attributes, normally a Button. The Popover adds both.
- `label`: the accessible name of the panel ("Payment terms").
- `children`: the content, or a function that receives `close`, for a key inside that finishes the job.
- `side`: `bottom` (default) or `top`. It flips when there is no room and the other side has some.
- `align`: `start` (default), `center` or `end`. Start and end follow the reading direction.
- `open` and `onOpenChange` to control it, or `defaultOpen`, which never takes focus on load.

## Rules
- Use it for one to three fields or a short explanation. More than that is a Sheet.
- For a list of actions use a Menu. For a plain label use a Tooltip.
- Do not put it inside a paragraph: the panel is a block element. The trigger can sit in any clipped or scrolling box, because the panel is drawn in the browser's top layer.
- The panel is 320px wide on `popover`, flat, with a `border` hairline. Only the controls inside it take a press.

## Keyboard
Enter or Space on the trigger opens it and moves focus to the panel. Tab goes through the content and then on to the page, which closes it. Escape closes it and returns focus to the trigger. A press outside closes it and leaves focus where you pressed.

## Motion
The panel arrives over `--dt-dur-pop`: 4px from the trigger's side and up from 0.97, with its origin at the trigger. It leaves at once. With reduced motion it appears in place.

## Where the idea came from
Standard anatomy from shadcn/ui. Written from scratch on the browser's popover top layer. No code from the library.
