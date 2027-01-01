# Stepper

A row of steps for a flow with a fixed order, with the current step outlined. Ships with `Progress`, the plain bar.

## You provide
- `steps`: `[{ label, hint? }]`, three to five of them.
- `current`: the index of the step in progress. Equal to `steps.length` means all done.
- `onStepChange`: makes the finished steps and the current one pressable, to go back.
- `<Detent.Progress value={0..100} label="Setup" />` for a bar: `muted` rail, `primary` fill, the percent as a SlidingNumber.

## Rules
- Number steps only when the order is real. Three unrelated features are not steps.
- Done is the `primary` fill with a check; current has a double-weight `foreground` outline; to do is outlined in `input` with `muted-foreground`.
- Labels are nouns of one or two words. Put instructions in the step's own screen.
- Always pair it with the buttons that move through it; the stepper alone is not the navigation.

## Motion
The rail fills on `--dt-spring-glide`. The step you arrive on rises on `--dt-spring-pop`; the one you leave gets its check wiped in. The bar moves by transform, never by width.

## Where the idea came from
A multi-step flow that shows its progress is the idea kept from Forge UI's onboarding block. Built from this system's keys.
