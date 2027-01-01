# AccentPicker

A row of eleven coloured keys. The picked one gets a check, and its name is what you put in `data-accent`.

## You provide
- `value` and `onValueChange`, or `defaultValue` ("navy"). The value is an accent name.
- `options`: which names to offer, all eleven by default. The list is also on `Detent.accents`.
- `label` ("Accent"). `showName={false}` hides the name of the picked hue.

## Using an accent
The picker only reports a name. Put that name on any element and everything inside it is re-hued:

```jsx
const [accent, setAccent] = useState("cobalt");
<main data-accent={accent}>
  <AccentPicker value={accent} onValueChange={setAccent} />
  <Button variant="primary">Send invoice</Button>
</main>
```

- The names: `navy`, `cobalt`, `slate`, `teal`, `pine`, `olive`, `ochre`, `clay`, `mulberry`, `crimson`, `graphite`.
- `data-accent` sets six tokens: `primary`, `primary-foreground`, `on-primary`, `primary-edge`, `primary-ink` and `primary-soft`. It works in every theme, light and dark, each with its own values. Neutrals and status colours stay as they are.
- No picker is needed. A fixed `data-accent="teal"` on the page root is a complete re-skin.

## Rules
- One accent per product. Offer the picker only when choosing a colour is the person's to do, such as branding a client workspace.
- To tag things by colour, use `<Badge hue="teal">` instead of putting `data-accent` on parts of a page.
- Always keep the name or a word near a hue. Colour alone does not carry meaning.
- `ochre` sits near `warning`, `clay` near `destructive`, and `teal` and `pine` near `success`. With those, keep the accent for solid fills and statuses for tinted badges with a word.

## Keyboard
One Tab stop. Arrow keys move and pick, and wrap at the ends. Every key has the name of its hue as its label.

## Motion
A pressed swatch squeezes to `press-scale-sm`; the picked one gets a check, wiped in over `--dt-dur-pop`. The colours around it change with each component's own short colour fade. Reduced motion swaps them in place.

## Where the idea came from
The wiped check is the state change kept from Animate UI. Re-hueing through a few named variables follows shadcn/ui's theming. Written from scratch; no code copied.
