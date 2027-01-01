# Detent

The Pixel Peak Labs design system: 73 React components, tokens, motion and four full-page patterns.

<a href="https://design.jtporter.dev/detent/">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/images/detent-dark.png">
  <img alt="A studio dashboard built with Detent: figures, a line chart, an invoice table, a calendar and a booking form" src=".github/images/detent-light.png">
</picture>
</a>

- **Guide:** [docs/guide.md](docs/guide.md). Read it before building a screen.
- **Site:** [design.jtporter.dev/detent](https://design.jtporter.dev/detent/). Every component with a live demo and its code, and the [page patterns](https://design.jtporter.dev/detent/patterns/).
- **Changes:** [CHANGELOG.md](CHANGELOG.md)

## Use it in a project

Until it is on a registry, install a release file. Put it in the project so every machine and the deploy can find it:

```bash
# in this repo
npm pack                       # makes pixelpeaklabs-detent-0.9.2.tgz
# in the project
mkdir -p vendor && cp ../detent/pixelpeaklabs-detent-0.9.2.tgz vendor/
npm install ./vendor/pixelpeaklabs-detent-0.9.2.tgz @fontsource/geist-sans
```

```tsx
import '@fontsource/geist-sans/400.css';
import '@fontsource/geist-sans/500.css';
import '@fontsource/geist-sans/600.css';
import '@pixelpeaklabs/detent/tokens.css';
import '@pixelpeaklabs/detent/styles.css';
import { Button } from '@pixelpeaklabs/detent';
```

Set the theme on the page: `<html data-theme="light">`, or `dark`, `cobalt-light`, `cobalt-dark`, `pine-light`, `pine-dark`, `mulberry-light`, `mulberry-dark`.

Scripts shrink by themselves: a bundler keeps only what you import. For styles, write a file with only the parts you use, and import that in place of `styles.css`:

```bash
npx detent-css Button Field Menu > src/detent.css
```

## What it costs

Gzipped, without React. `npm run size` checks it.

| You import | Script | Styles |
| --- | --- | --- |
| Button | 2 KB | 4 KB |
| Dialog | 3 KB | 5 KB |
| Menu | 28 KB | 4 KB |
| Select | 37 KB | 5 KB |
| Everything | 103 KB | 19 KB |

Menu, Select, Combobox and DatePicker share most of their weight, so the second one is cheap.

## Work on it

```bash
npm install
npx playwright install        # once: Chromium, Firefox and WebKit
npm run build                 # dist/ and artifact/project/
npm test                      # every suite, in Chromium
npm run screenshot            # redraw the picture above, after a change you can see
BROWSER=webkit npm run test:only     # the same, in Safari's engine
BROWSER=firefox npm run test:only
REACT=19 npm run test:only
```

- `src/` components, one module per family. `src/aria.js` holds the ones built on React Aria.
- `src/styles/` styles, in the same order. `contrast.css` is Windows high contrast.
- `tokens/` the palette and the solver that keeps every contrast promise.
- `docs/components/` one page per component. `previews/` the live examples.
- `patterns/` sign-up, checkout, settings and errors. `npm run patterns` builds a page of them.

## Rules

1. **The list is frozen at 73 components.** A new one needs two real projects asking for it. A test enforces this.
2. **Fix it here, not in the project.** If a project needs an override, that is a bug report for this repo.
3. **Versions mean something.** Patch: a fix nobody has to act on. Minor: something new. Major: a removed prop, a renamed token, or a change a project must make by hand. Before 1.0, a minor may break; the changelog says so.
4. **Every change adds a line to the changelog,** written for the person updating a project.
5. **1.0 waits for** two live projects and a full [screen reader table](docs/screen-readers.md).

## License

MIT. Sources and the licenses of what Detent uses are in `THIRD-PARTY.md`.
