# Field

A labelled text input with room for a hint and an error that says how to fix it.

## You provide
- `label`: always. Sentence case, no colon.
- `hint`: one short line of help. `error`: the message that replaces it when the value is wrong.
- Any input attribute: `type`, `value`, `onChange`, `placeholder`, `disabled`, `autoComplete`. `multiline` renders a textarea.

## Rules
- The control is `card` with an `input` outline (3:1 on `background`, `card` and `muted`). Its border never changes width between states.
- An error says how to fix it ("Add the part after the dot, like .com"), in `destructive-ink`, with an icon so it does not rely on colour.
- The message line keeps its height, so the form does not jump when an error appears.
- Placeholders are examples in `muted-foreground`, never the label.
- Fields are 40px tall and line up with a `md` Button face.

## Motion
The hint and the error swap with a 6px rise over `--dt-dur-pop`. Focus shows the `ring` instantly, with no fade.

## Where the idea came from
Forge UI's animated form is the prompt; what survives is the message swap. 
