# Changelog

Written for the person updating a project. "Do this" means you have to act.

## 0.10.0 (2027-01-01)

Nothing you already use changed color.

- Two new palettes, each light and dark: Ochre (`ochre-light`, `ochre-dark`) and Crimson (`crimson-light`, `crimson-dark`). That makes six.
- New accent `crimson`, the eleventh. Crimson is close to the destructive red, so read the note in the guide before you use it.
- Do this if you show an AccentPicker without `options`: it now offers eleven colors. Pass `options` to keep your ten.

## 0.9.3 (2027-01-01)

No component changed.

- Install from a web address: see the README. Detent now has a [public site](https://design.jtporter.dev/detent/).

## 0.9.2 (2027-01-01)

Found by the first run in Safari's engine.

- Combobox: in Safari, clicking a filled box and typing now replaces the old text. Before, the letters landed in the middle of it and nothing matched.
- Avatar: a photo that fails right away shows initials. Before, it could stay a broken image.
- SortableList and Board: an item dropped quickly lands where you let go, even if the phone is slow to draw.

## 0.9.1 (2027-01-01)

No component changed.

- Detent is under the MIT license.
- `THIRD-PARTY.md` lists what it uses, with the license texts, and where ideas came from.

## 0.9.0 (2027-01-01)

The first numbered version. Detent is now a package.

### Do this

- Import from `@pixelpeaklabs/detent` in place of reading `window.Detent`. The claude.ai design system still provides `window.Detent`.
- Delete copied Detent files and any overrides the project added.
- Check buttons, menus and tables by eye: 13px and 15px text is gone. Controls are 14px, words people read are 16px.
- If a script or test finds a Select by `role="combobox"`, look for a button. The open list now holds focus.

### New

- Menu, Select, Combobox, Calendar and DatePicker get their keyboard, touch and screen reader behavior from React Aria. Props have not changed.
- Date names and screen reader messages follow the reader's language.
- Windows high contrast mode.
- `detent-css` writes a stylesheet with only the components you name.
- React 19, as well as 18.
- Four patterns: sign-up, checkout, settings and errors.

### Fixed

- On React 19, closed Stagger and Genie panels are really off: nothing inside can take focus.
- Tabs without panels no longer point screen readers at something that is not there.
- The hint on a disabled Switch, Checkbox or Slider stays readable, because it says why the control is off.
- Toasts sit in one live region, so screen readers announce them more reliably.

## Before 0.9.0

Detent lived only as a claude.ai design system. The last version there without this package was `1798766260-6a63` (2026-12-31): stronger contrast, Avatar on the full hue, LabelRows, Geist.
