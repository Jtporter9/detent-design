# Loader

A small sign that work is in progress, in two shapes: a 3 by 3 dot matrix, and three tiles hopping in turn.

## You provide
- `variant`: `matrix` (default) or `keys`.
- `size`: `md` or `lg`.
- `label`: what is loading ("Loading invoices"). Read by screen readers; `showLabel` prints it.

## Rules
- It takes the text colour around it. Do not colour it `primary` unless it sits on a `primary` fill.
- Use it where the wait is short and has no measurable progress. If you know the progress, use `Progress` or `Flow`.
- One loader per region. Never a loader on something that is not loading.
- `keys` is the one used inside Button while an action runs.

## Motion
Opacity steps around the ring of the matrix (1.2s), or a 3px hop along the row of tiles (0.9s). Both stop under reduced motion and rest on a fixed pattern, so the label must carry the meaning.

## Where the idea came from
Uiverse's playful loaders are the prompt. The dot matrix is the system's pixel detail, used here and in the Flow node only.
