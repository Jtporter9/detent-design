# Dialog

A panel over the page for one decision or one short form, built on the browser's own `<dialog>`.

## You provide
- `open` and `onOpenChange(false)`. The Dialog never closes itself: it asks, and you set `open`.
- `title`: always. It names the dialog for screen readers. `text`: one or two sentences beneath it.
- `children`: the form or content. `footer`: the keys, in reading order, the way out first ("Keep it", then "Void invoice").
- `size`: `sm` 400px, `md` 480px (default), `lg` 680px. It never gets wider than the screen.
- `dismissible`: `true` by default. `false` removes the close key and ignores Escape and the backdrop. Then the footer must hold a way out.
- `side`: `center` by default. For a panel on an edge, use Sheet.
- `inline`: draws the panel in the page, with no backdrop and no focus handling. For documentation and mocks only.
- `closeLabel`: the accessible name of the close key. Default "Close".
- Mark an element with `data-autofocus` to choose where focus lands.

## Rules
- Use it when the person has to answer before going on. For a result, use a Toast. For a small setting beside its control, use a Popover.
- The title asks the question or names the task, and the button repeats the verb: "Void invoice NF-2041?" and "Void invoice", never "OK".
- One `primary` or one `destructive` key in the footer. The other is `ghost`.
- Do not open a Dialog from a Dialog. Change the content instead.
- The panel is `popover` with `radius-xl` and `shadow-float`; the page behind it is covered by `scrim`. No blur.

## Keyboard
- On opening, focus goes to the element marked `data-autofocus`, or the first form field, or the first footer key, or the close key, in that order. A tall dialog that scrolls skips the footer step.
- Tab stays inside, because the browser makes the rest of the page inert. Escape closes. Focus returns to the control that opened it.
- A Menu, Select, Popover or Tooltip open inside takes the first Escape. The next one closes the Dialog.
- A press closes only if it starts and ends on the backdrop, so dragging a text selection out of the panel is safe.

## Motion
The panel rises 12px from 0.97 on `--dt-spring-glide` and the scrim fades over `--dt-dur-move`. Leaving takes `--dt-dur-pop` on `--dt-ease-in`. With reduced motion it appears and goes at once.

## Where the idea came from
Standard anatomy from shadcn/ui: title, description, body, footer. Written from scratch on the native `<dialog>` element. No code from the library.
