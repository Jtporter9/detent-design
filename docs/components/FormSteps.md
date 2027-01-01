# FormSteps

A long form cut into a few short steps, with the Stepper on top and one main button.

## You provide
- `steps`: `[{ label, title?, text?, content, validate? }]`, two to five. `content` is any fields; give each a `name`.
- `validate(formData)`: return a message to stop, or nothing to go on. It can be async.
- `onSubmit(formData)`: return a promise and the button shows the wait. If it throws, the message is shown and nothing typed is lost.
- `done`: what to show afterwards. `submitLabel`, `nextLabel`, `backLabel`.

## Rules
- Under about six fields, use one plain form.
- Ask for the easy things first and contact details where they make sense. Say why you ask for anything unusual.
- `required`, `type="email"` and the like are checked before moving on.
- Everything typed stays when going back. Finished steps can be clicked; later ones cannot.

## Keyboard
Enter goes to the next step or sends. Focus moves to the new step's title, which is read out with its number.

## Motion
The next step slides in from the side you are heading. With reduced motion it is simply there.

## Where the idea came from
Multi-step forms are a common pattern; this one keeps the browser's own form behaviour. Written from scratch, no code copied.
