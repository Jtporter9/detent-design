# Select

A key that opens a list and shows the one option you picked.

## You provide
- `options`: `[{ value, label, hint?, disabled? }]`. Labels are plain strings, because typing jumps to them.
- `value` and `onValueChange` to control it, or `defaultValue` to let it run itself.
- `label`, and optional `hint` or `error`. The error replaces the hint. Without `label`, give it an `aria-label`.
- `placeholder`: shown until something is picked ("Choose one"). `name` adds a hidden input, so the value goes with a form.
- `disabled`, and `defaultOpen` to start open. Starting open never takes the focus.

## Rules
- It looks like a button because you press it and do not type in it. Its outline turns `foreground` while its list is open.
- Use it for five to fifteen options. With two to four, use a RadioGroup so every option is in view. For long lists you search, use Command.
- Say why an option is disabled in its `hint` ("Needs owner approval").
- An error says what to do next ("Choose an account to continue").
- The list opens in the browser's top layer, so no parent clips it. It flips above the key when there is no room below.

## Keyboard
Focus moves into the list while it is open and back to the key when it closes. Down, Up, Enter or Space opens the list. Down and Up move, Home and End jump to the ends, and disabled options are skipped. Typing jumps to a label, spaces included; the same letter again steps through its matches. Enter or Space picks. Tab picks and moves on. Escape closes and changes nothing.

## Motion
The list fades and settles from 4px away over `--dt-dur-pop`. One highlight slides between rows on `--dt-spring-snap`. The chevron turns over `--dt-dur-pop`. With reduced motion all three jump to place.

## Where the idea came from
The anatomy follows shadcn/ui's Select. The sliding highlight is the spring state change kept from Animate UI. The look and motion are ours. Keyboard, touch and screen reader behaviour comes from React Aria.
