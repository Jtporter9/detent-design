# Alert

A message that stays on the page, next to what it is about.

## You provide
- `title`: what happened, in one line. `children`: what it means or what to do.
- `tone`: `info` (default, neutral), `success`, `warning` or `destructive`.
- `action`: one Button, small. `onDismiss` adds a close button; you remove the alert. `dismissLabel` names that button.

## Rules
- Alert for something that is still true, Toast for something that just happened elsewhere, a Field error for one input.
- Errors say what happened, what did not, and how to fix it. Do not let people dismiss a problem that is still there.
- The title is the message. Do not write "Error" or "Success": the tone word is already read out to screen readers.
- One tone per message and no stripe down the side.
- After a dismiss, focus is yours to place if the page has a better spot for it.

## Keyboard
The action and the close button are ordinary Tab stops. `destructive` is announced at once, the others when the reader is idle.

## Motion
None. It is there or it is not.

## Where the idea came from
The anatomy is from shadcn/ui. Written from scratch, no code copied.
