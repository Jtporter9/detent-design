# Button

A flat control that answers a press with a quick squeeze and springs back.

## You provide
- `children`: the label. A verb first, sentence case, two or three words: "Save changes", "Send invoice".
- `variant`: `secondary` (default, neutral with an outline), `primary` (the `primary` fill, once per view), `ghost` (no outline, for cancel and toolbar actions), `destructive` (only for deleting).
- `size`: `sm` 32px, `md` 40px, `lg` 48px. Use `lg` on touch-first screens.
- `action`: an async function. The button runs it and shows the result by itself: a loader while it runs, then the done label for `doneFor` ms (1800).
- `loadingLabel`, `doneLabel`: the words for those two states ("Saving", "Saved"). The button is as wide as its longest label, so nothing shifts.
- `state`: `idle`, `loading` or `done`, when you drive it yourself instead of passing `action`.
- `href` renders a link that looks and presses the same. `block` fills the row. Everything else goes to the element.

## Rules
- One `primary` per view. Everything else is `secondary` or `ghost`.
- Never put two filled buttons side by side: pair `primary` with `ghost` or `secondary`.
- A disabled button is faded and does not squeeze. Say why it is disabled next to it.
- If `action` fails, the button returns to idle. Report the failure with a Toast (`tone="destructive"`) or an inline Field error.
- Do not animate the label yourself and do not add an icon on the right as decoration.

## Motion
A press scales the face to `press-scale` (0.97) and deepens its fill in `--dt-dur-press` (90ms). Letting go springs it back on `--dt-spring-pop`, the only spring that overshoots. When the work is done the face gives the same small pop as the labels roll on `--dt-spring-glide`. Nothing moves down and nothing casts an edge.

## Where the idea came from
A press you can feel is the idea kept from Uiverse's buttons, without their 3D edges, glow or gradients. Loading to saved is the idea kept from Animate UI. No code from either.
