# Dock

Primary navigation as a short row of keys. Keys near the pointer rise to meet it; the current page is filled and outlined.

## You provide
- `items`: `[{ id, label, icon, href?, onSelect? }]`, three to six. `icon` is a node, for example `<Detent.Icon name="home" />`.
- `current`: the id of the page you are on. `onSelect(id)` for client-side routing.
- `label`: the accessible name of the nav ("Workspace").

## Rules
- Every key has a visible word under its icon. No icon-only docks and no tooltips standing in for labels.
- The dock is `card` with a `border` hairline and `radius-xl`; keys are `radius-md` (18 minus the padding, rounded to the control corner).
- Use one dock per app, at the bottom of a phone screen or floating over a canvas. For sections of one page, use Tabs.
- The filled key is the only state marker. Do not add a dot or an accent bar.

## Motion
While the mouse moves over it, each key rises up to 6px by how close the pointer is (reach 140px). On leave they settle on `--dt-spring-snap`. A press squeezes the key to `press-scale`. Keyboard focus raises the focused key 4px. Touch and reduced motion get the press only.

## Where the idea came from
One pointer-reactive moment is the idea kept from Vengeance UI's glass dock. The glass, blur and magnifying scale were left behind; the keys rise instead of growing.
