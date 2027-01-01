# Switch

An on or off setting that takes effect at once: a flat thumb that slides in a track.

## You provide
- `checked` and `onCheckedChange`, or `defaultChecked`.
- `label` and optional `hint`: the text beside it. Passing `label` wraps both in one click target.
- `disabled`. Without `label`, give it an `aria-label`.

## Rules
- Use a Switch when the change applies immediately. If the person still has to press Save, use a Checkbox.
- The label names the thing, not the action: "Email receipts", not "Enable email receipts".
- On is the `primary` fill with a `primary-edge` outline; off is `muted` with an `input` outline. Never signal on or off by colour alone in copy: the thumb position carries it.

## Motion
The thumb crosses on `--dt-spring-pop` and stretches as it goes, wide and a little flat, then settles round. It squeezes to `press-scale-sm` while pressed. Track colour changes over `--dt-dur-move`.

## Where the idea came from
The spring on a state change is the idea kept from Animate UI's Switch; the thumb that answers a press is from Uiverse's toggles. No code from either.
