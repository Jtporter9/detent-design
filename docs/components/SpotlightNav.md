# SpotlightNav

A top bar of links with one flat highlight that follows the pointer and rests on the current page.

## You provide
- `items`: `[{ id, label, href?, onSelect? }]`, three to six, one word each. With `href` an item is a link, without it a button.
- `current`: the id of the page you are on. `onSelect(id, event)` for client-side routing; call `event.preventDefault()` to stop the page load, from the bar or from the menu.
- `brand`: the site name or mark on the left. `action`: one control on the right, usually a small Button.
- `label`: the accessible name of the nav ("Main"). `minWidth`: the bar's own width in px under which the links fold into a Menu (620). Raise it if your labels are long.

## Rules
- One per page, at the top. For an app with a few fixed places use the Dock; for views of one thing use Tabs.
- The highlight is `accent`, a neutral surface. Do not recolour it with `primary` and do not add a glow.
- The current page is marked by the underline, not only by the highlight, because the highlight moves away.
- Only the `action` and the menu button look like buttons.

## Keyboard
Tab moves through the links in order and the highlight goes with focus. Folded, the Menu button opens with Enter, Space or Down; arrows move, Escape closes.

## Motion
The highlight moves and stretches with a FLIP transform on `--dt-spring-snap` and can be interrupted on the way. Only a mouse moves it by hovering. With reduced motion it jumps.

## Where the idea came from
A highlight that follows the pointer along a nav is the idea kept from Vengeance UI, rebuilt flat with no glow. Written from scratch, no code copied.
