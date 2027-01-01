# Combobox

A field you type in to narrow a long list, then pick one thing or several.

## You provide
- `label`, `hint`, `error`, `placeholder`, `name`, `disabled`.
- `options`: `[{ value, label, hint?, keywords?, disabled? }]`. `keywords` are extra words to match.
- `value` or `defaultValue`, and `onValueChange`. With `multiple` the value is a list and picks show as chips.
- For a list from a server: `onQueryChange(text)`, `filter={false}` and `loading`. `emptyText`.

## Rules
- For more than about ten options. Under five use RadioGroup, up to ten use Select.
- Only listed values can be picked; leaving the field puts the last pick back. For free text use a Field.
- Chips are for picks, not decoration. Past eight or so, use a Table with checkboxes.

## Keyboard
Type to filter, Up and Down move, Enter picks, Escape closes. With `multiple`, Backspace in the empty field removes the last chip.

## Motion
One highlight slides between rows on `--dt-spring-snap`, as in Select. A new chip settles in. With reduced motion both are still.

## Where the idea came from
shadcn builds one from its Command list; this one is a real combobox input with chips. Keyboard, touch and screen reader behaviour comes from React Aria.
