Detent is a component system for client sites and apps. A detent is the click stop in a switch or a dial: the point where a control tells you it has moved. Every rule below serves that one idea.

Read this page before using anything. Tokens are in `tokens.json`; components are on `window.Detent`; motion values are CSS custom properties in `components/bundle.css`.

## Direction

- **Product.** One set of controls a small studio can ship to any client, on the web (React, shadcn/ui projects) and in React Native, and re-skin in an afternoon.
- **Character.** Flat, springy, level-headed.
- **World.** A well-made control panel, drawn flat: switches, sliders and labels, each with one clear click stop.
- **Moments.** Two. The press: a control squeezes a little under the finger and springs back. The slide: highlights, digits, checks and lists all move on the same three springs.
- **Signature.** The click. One quick squeeze (`press-scale`), one spring back, and one highlight that slides to whatever you picked. No depth, no edges, no drop.

## Three kinds of surface

Everything is flat. Fill and outline say what a thing is for.

1. **Filled, or outlined in `input`, means you can use it.** Buttons, checkboxes, switches, fields, dock keys and option cards. Pressing one squeezes it to `press-scale` (0.97), or `press-scale-sm` (0.92) for small controls, and it springs back.
2. **`muted` means a track.** The Tabs track, the switch when off, the progress and slider rails. Something slides along it.
3. **A `border` hairline, or nothing, means read.** Cards, badges and text. They do not respond to a press.

The picked one of a set is marked by fill, outline or a check, never by height. Do not add a bottom edge, a bevel, an inset shadow or a downward push to any control.

## Charts

- Pick the form from the question. Change over time: LineChart. Amounts: BarChart. A ranking: BarList. A split: DonutChart. When: Heatmap. One number: Stat or ProgressRing, not a chart.
- One series takes the accent. Two or more take `chart-1` to `chart-6` in that order, on every chart in the product. The order is checked for colour blindness in light and dark; do not shuffle it, add a seventh or borrow status colours.
- One scale per chart, bars from zero, and colour on marks only, never on text.
- One main chart per view. Anything beside it is smaller and different in kind.
- Every chart has a table view. Say the unit and the period in `text`.

## Micro-interactions

- Each one shows a change of state: listening, moved, put away, finished. If nothing changed, nothing plays.
- One at a time where the person is looking. A staged moment, such as a booking being made, may chain EdgeGlow, TextMorph, ArcMove and RingCheck, in that order.
- EdgeGlow is the only glow in the system, in one hue, and only while something is listening or working.
- Blur is for the middle of a change, under 300ms, and never on something at rest. SlidingNumber, TextMorph and IconSwap use it.
- A Switch stretches as it crosses, and SlidingNumber blurs as it rolls. Both do it on their own.

## Marketing pages

- Build a page from the blocks in the order the visitor thinks, not all of them every time. A common one: SpotlightNav, Hero, the work (Gallery or BeforeAfter), FeatureGrid, Pricing, Faq, Footer.
- Six to nine sections. Every block sets its own width and spacing, so stack them with nothing in between.
- The Hero is the staged moment. Below it, one ImageReveal or one Reveal is plenty.
- One main button on the page, with the same words in the nav, the Hero and the Footer.
- Quotes, logos, prices and figures are real or they are left out. The previews hold sample text on purpose; it must never ship.

## Scroll motion

- One or two moments per page, from Reveal, ImageReveal, CountUp and ScrollStory together. A ScrollStory uses the whole budget.
- Things arrive once and stay. Nothing leaves when you scroll back, nothing takes over the scroll wheel, and nothing needed at once waits for a scroll.
- Content shows without script, in print and with reduced motion.

## Where the ideas came from

Five libraries and one base were studied. One idea was taken from each; their looks, code and assets were not. Every component README names its source again.

| Source | The idea kept | Where it lives | Left behind, and why |
| --- | --- | --- | --- |
| shadcn/ui | The token vocabulary and component anatomy | `tokens.json` uses its names (`background`, `foreground`, `card`, `popover`, `primary`, `secondary`, `muted`, `accent`, `destructive`, `border`, `input`, `ring`, `radius`), so the system drops onto a shadcn project by overriding CSS variables | Its neutral look and its Geist type. The names are an interface, not a style |
| Animate UI | One spring vocabulary for state changes | Tabs highlight, Switch thumb, Checkbox wipe, SlidingNumber, Toast list, Button loading to done; the one sliding highlight in Menu, Select and Command; Table rows and Accordion items gliding to their new place | Animating every primitive, and icons that wiggle on hover. Motion here answers an action |
| Uiverse | Controls that answer a press, and playful loaders | The squeeze and spring back on every control; Loader | 3D edges, glow, neon, glass, neumorphism, gradients |
| Vengeance UI | One pointer-reactive moment, and kinetic type for a hero | SpotlightNav (a flat highlight follows the pointer), Dock (keys rise toward the pointer), Card (leans toward the pointer), KineticText | Cursor trails, ray backgrounds, glass, blur, scramble text. A page gets one staged moment |
| Forge UI | Blocks that tell a process as a story | Stepper with Progress, Flow (streams into a node, a result comes out), Field message swap | Looping decorative streams. Flow runs only on real progress |
| Uilora | The same motion on the web and in React Native | The spring table below gives one set of numbers for CSS, Motion and Reanimated | Cinematic hero backgrounds, pill-everything, pointer-following fluid effects |

Their own sites share a look: near-black pages, white type, one blue or indigo accent, pills and glow. Detent is built to not look like any of them: a warm paper and graphite ramp, a deep navy accent by default, square-shouldered corners and flat controls.

## Color

One tinted neutral ramp, three text roles, one hue at a time. Six palettes ship, each light and dark, and eleven accents work inside any of them.

- Pages are `background`. Cards and fields are `card`. Tracks and neutral badges are `muted`. Hover and selected rows are `accent`.
- Text is `foreground`. Descriptions and inactive labels are `foreground-soft`. Meta, captions and placeholders are `muted-foreground`, never body copy.
- **`primary` is the brand hue, and the only one.** It fills the primary button, checked boxes, the switch when on and finished steps. `accent` keeps its shadcn meaning, a neutral hover surface: do not use it for brand colour.
- Text on a `primary` fill is `on-primary` (an alias of `primary-foreground`). The brand hue used as text or a small mark is `primary-ink`, which has its own deeper value in the light theme; behind it goes `primary-soft`.
- A filled button has no outline. A filled checkbox, radio, switch or progress bar is outlined in `primary-edge`; neutral controls are outlined in `input`.
- `border` is for decoration only: a hairline at 17% in light themes, 15% in dark ones. Anything you can operate is outlined in `input`, which holds 3:1.
- **Check surface against surface, not only text against surface.** In light themes `muted` is at least 1.2:1 from `background`. Below that, grey blocks melt into the page even when every word passes.
- In light themes `card` is almost the same as `background` (1.04:1). A card, field or panel always keeps its outline; without one it disappears.
- Status colours carry meaning and always come with a word: `success` on `success-soft`, `warning` on `warning-soft`, `destructive-ink` on `destructive-soft`. `success` leans teal so it does not depend on telling red from green.
- The toast slab is `inverse` with `inverse-foreground`.
- The focus ring is `ring`: solid, 2px, 2px offset, neutral, instant. On `inverse` it is `inverse-foreground`.

Do not show two accents as actions in one view. Do not use gradients between hues, gradient text, glows or coloured shadows. Do not write a colour that is not a token.

### Palettes

Set `data-theme` on the page. A palette changes the hue and gives the neutrals a faint matching tint.

| Palette | Themes | Reach for it when |
| --- | --- | --- |
| Navy | `light`, `dark` | The default. Deep navy on warm paper and graphite: consulting, finance, most client work |
| Cobalt | `cobalt-light`, `cobalt-dark` | Software, health, anything that should feel a little brighter |
| Pine | `pine-light`, `pine-dark` | Outdoors, property, food, home services |
| Ochre | `ochre-light`, `ochre-dark` | Makers, cafes, craft. Its buttons carry dark text |
| Crimson | `crimson-light`, `crimson-dark` | Sport, restaurants, anything that wants to be bold. Read the note on red below |
| Mulberry | `mulberry-light`, `mulberry-dark` | Studios, hospitality, retail |

### Accents

Put `data-accent` on the page, a section or one component and everything inside takes that hue: `<html data-theme="light" data-accent="teal">`. It works on every palette, light or dark.

The eleven: `navy`, `cobalt`, `slate`, `teal`, `pine`, `olive`, `ochre`, `clay`, `mulberry`, `crimson`, `graphite`. Each is five tokens: `hue-teal` (the fill), `hue-teal-on` (text on it), `hue-teal-edge`, `hue-teal-ink` (the hue as text) and `hue-teal-soft` (the tint).

- One accent per product, picked once. Use several at the same time only to tell categories or people apart, as a tint behind a word (`Badge hue="mulberry"`) or as the fill of an `Avatar`. Always with a word or a name.
- `graphite` is the quiet choice when the client's photographs should carry the colour.
- Some accents sit near a status colour: `ochre` by `warning`, `clay` and `crimson` by `destructive`, and `teal` and `pine` by `success`. Keep the accent for solid fills and statuses for tinted labels with a word.
- With `crimson`, the main button and a destructive button are both red. Never put the two side by side: open a destructive action from a quiet button or a menu, name it ("Delete invoice"), and confirm it in a Dialog.
- Every hue is held to low saturation on purpose. In the light themes the fills are deep with light text; in the dark themes they are mid-tones with light text, never pastels. `ochre` is the one light fill and takes dark text. When you add a client's hue, bring its saturation down to match before you check the contrast.

Checked contrast (WCAG 2) for the two navy themes, light then dark. The same pairs, and every accent in every theme, pass the same floors:

| Pair | Light | Dark | Floor |
| --- | --- | --- | --- |
| `foreground` on `background` | 17.8 | 15.9 | 4.5 |
| `foreground-soft` on `background` | 9.6 | 9.1 | 4.5 |
| `muted-foreground` on `background` | 7.3 | 6.9 | 4.5 |
| `muted-foreground` on `muted` | 6.0 | 5.4 | 4.5 |
| `on-primary` on `primary` | 10.7 | 5.9 | 4.5 |
| `primary-ink` on `background` | 10.4 | 7.6 | 4.5 |
| `primary-ink` on `primary-soft` | 9.3 | 5.7 | 4.5 |
| `on-destructive` on `destructive` | 6.6 | 5.6 | 4.5 |
| `destructive-ink` on `background` | 6.4 | 7.2 | 4.5 |
| `success` on `background` | 7.2 | 7.8 | 4.5 |
| `warning` on `background` | 6.4 | 7.4 | 4.5 |
| `inverse-foreground` on `inverse` | 15.8 | 14.8 | 4.5 |
| `input` on `background` | 4.4 | 4.7 | 3 |
| `input` on `card` | 4.6 | 4.4 | 3 |
| `primary-edge` on `background` | 17.0 | 4.0 | 3 |
| `ring` on `background` | 16.7 | 15.9 | 3 |

## Type

One family, Geist, for everything. Size and weight do the work a second face used to do.

- **Weight 600**, for headings from 22px up: `hero`, `display`, `headline`, `title`, `subtitle`. Never on labels, buttons, body or anything under 22px.
- **Weights 400 and 500**, for everything else: `lead`, `body`, `body-strong`, `label`, `small`, `caption`, `figure`.
- Code falls to the system mono (`code`). It is not a brand face: never use it for labels, meta or figures.

Rules: body copy is `body`, 16px, never smaller. Running text is at most 65 characters wide. Use three sizes per view. On a dense screen, such as a chat or a list, set your own text in two: 16 for names and words, 14 for everything around them. Keep 12 for tight marks like badges. Sizes one pixel apart look like mistakes. Hierarchy comes from size and from the three text colours, not from weight: nothing heavier than 600, no italics for emphasis. Labels, tabs, table heads and badges are sentence case and untracked; no all-caps, no small caps, no label above a heading. Negative tracking is only on `hero`, `display` and `headline`. Figures use tabular numerals and one format per screen.

## Spacing and layout

Everything sits on a 4px grid: `space-1` 4, `space-2` 8, `space-3` 12, `space-4` 16, `space-5` 20, `space-6` 24, `space-8` 32, `space-10` 40, `space-12` 48, `space-16` 64, `space-24` 96, `space-32` 128.

- Inside a control: `space-1` to `space-3`. Between sibling controls: `space-3`. Card padding: `space-6`. Between cards: `space-6`. Between groups: `space-8`. Between sections: `space-12` in apps, `space-24` on landing pages.
- Space inside a group is always smaller than space between groups.
- Controls are `control-sm` 32, `control-md` 40 or `control-lg` 48 tall. A field and the button next to it share a height. Use `control-lg` where fingers are the pointer.
- Cap the page container (1360 to 1440px) and centre it. Gutters are `space-4` on phones and `space-8` on desktop.

## Shape and depth

- Radii nest: inner equals outer minus the padding between them, never below `radius-xs`. Controls are `radius-md` (10). The highlight inside the Tabs track is `radius-sm` (10 minus 4). Cards are `radius-lg` (14). Panels and the dock are `radius-xl` (18). `radius-full` is for the switch and for dots only: no pill buttons, no pill cards.
- Controls have no depth. There are two shadows: `shadow-sm` (cards, light theme only) and `shadow-float` (popovers, dialogs and the toast stack, light theme only). In the dark theme floating things use a lighter surface and a hairline instead.
- **One thing to decide on is one card.** If it asks for a yes or no, its text, files and buttons all go inside, with a hairline above the buttons. A dashed `input` outline means a draft only you can see; a solid one means you are editing it.
- Never put a card in a card. Never add a coloured stripe to a card's side.

## Motion

Motion answers the person. Nothing moves by itself except a Loader, a Skeleton, an active EdgeGlow or RingCheck, a `live` badge and a Flow that is really running.

**Durations**

| Token | Value | Use |
| --- | --- | --- |
| `--dt-dur-press` | 90ms | Press, release, hover colour |
| `--dt-dur-pop` | 150ms | Check wipe, message swap, a toast leaving, tooltips and menus |
| `--dt-dur-move` | 180ms | Panel swap, pointer follow, track colour |
| `--dt-dur-shift` | 320ms | Large changes: sheets, layout |
| `--dt-dur-hero` | 640ms | The whole KineticText sequence |
| `--dt-stagger` | 36ms | Between words or list items; six items at most |

**Curves.** `--dt-ease-out` `cubic-bezier(0, 0, 0.2, 1)` for anything arriving or answering a press. `--dt-ease-in` `cubic-bezier(0.4, 0, 1, 1)` for anything leaving. `--dt-ease-standard` `cubic-bezier(0.4, 0, 0.2, 1)` for things that move and stay on screen.

**Springs.** Three, and no others. In CSS each one is a `linear()` trace of the real spring with a matching duration, so the same numbers work everywhere.

| Spring | Stiffness | Damping | Mass | Settles | Overshoot | Use |
| --- | --- | --- | --- | --- | --- | --- |
| `snap` | 900 | 54 | 1 | 230ms | none | Things that move a short way to a new slot: the Tabs highlight, the Switch thumb, dock keys settling |
| `glide` | 300 | 30 | 1 | 340ms | none | Things that travel: rolling digits, toasts entering, neighbours closing a gap, progress |
| `pop` | 500 | 29 | 1 | 360ms | 7% | Letting go of a press, a button that is done, the step you land on, kinetic words. Never on hover |

One system, three runtimes:

```css
/* CSS: what the bundle does */
.thumb { transition: transform var(--dt-spring-snap-dur) var(--dt-spring-snap); }
```

```jsx
// Web, with Motion
import { motion } from "motion/react";
<motion.div layout transition={{ type: "spring", stiffness: 900, damping: 54, mass: 1 }} />
// or: transition={Detent.motion.spring.snap}
```

```jsx
// React Native, with Reanimated
x.value = withSpring(on ? 20 : 0, { stiffness: 900, damping: 54, mass: 1 });
// a press: squeeze in 90ms, spring back on pop
s.value = pressed ? withTiming(0.97, { duration: 90 }) : withSpring(1, { stiffness: 500, damping: 29, mass: 1 });
```

In React Native, a button is one animated view inside a `Pressable` that scales with `s`. Use the hex values from `tokens.json` for colours and the px values as density-independent numbers.

**Rules.** Animate `transform` and `opacity` only; colour and border colour may transition. Never animate width, height, top, left, margin or padding: move things with a transform, and close gaps with a FLIP transform as Toast does. Never write `transition: all`. Never scale from 0; start at 0.9 or higher. A pressed control scales to `press-scale`, or `press-scale-sm` if it is small; nothing moves down. Hover may change a colour or move something a few pixels; it never scales a card. One staged moment per page (KineticText), and it finishes within `--dt-dur-hero`. Focus rings appear instantly. A ring around a whole scroll area (a chat log, a wide table) is only for screens with a mouse: set it under `(hover: hover) and (pointer: fine)` and `outline: none` otherwise, or an iPhone draws it after typing.

**Reduced motion.** The bundle handles it in CSS and in script: transitions collapse, loops stop, the Dock and Card stop tracking the pointer, KineticSwap rests on its last word, Flow shows state without travelling dots. Anything you add must do the same. With Motion, wrap the app in `<MotionConfig reducedMotion="user">`; with Reanimated, pass `reduceMotion: ReduceMotion.System`.

## Components

| Component | Use it for |
| --- | --- |
| Button | Actions. `primary` once per view; async work through `action` |
| Tabs | Views of one thing; also a segmented control |
| Switch | A setting that applies at once |
| Checkbox | A choice saved later; picking several |
| Field | Text input with label, hint and error |
| Card | One thing on a surface; interactive when it leads somewhere |
| Badge | A state or count in one to three words |
| SlidingNumber | A figure that changes while watched |
| Toast (`Toaster`, `useToasts`) | Results the person cannot see; failures |
| Stepper (and `Progress`) | Flows with a fixed order; measurable progress |
| Loader | Short waits with no measurable progress |
| Dock | Primary navigation, three to six places |
| KineticText (and `KineticSwap`) | The one staged headline |
| Flow | A process figure driven by real progress |
| Select | One choice from a list of about five or more |
| RadioGroup | One choice from two to five, all visible; `variant="cards"` for plans |
| Slider | A value where the rough position matters more than the digits |
| NumberField | A small exact number, stepped or typed |
| FileDrop | Choosing files by drop or by browsing |
| AccentPicker | Letting someone pick one of the eleven accents |
| Dialog | A short decision that must interrupt |
| Sheet | A longer task or detail beside the page |
| Popover | A small panel of controls beside its trigger |
| Menu | Actions on one thing |
| Tooltip | The name of an icon key, or its shortcut |
| Command | Finding a page or action by typing |
| SpotlightNav | The top bar of a site; folds into a menu when narrow |
| Breadcrumbs | Where a page sits, three levels or deeper |
| Pagination | Moving through a long list by page |
| Accordion | Questions and details most people skip |
| Avatar (and `AvatarGroup`) | A person, by photo or initials |
| Table | Records to compare, sort and select |
| Stat | One figure with its change and what it compares to |
| Alert | A message that belongs to the page and stays there |
| EmptyState | A list or view with nothing in it yet |
| Skeleton | The shape of content while it loads |
| LineChart | One to four things changing over time |
| BarChart | Amounts side by side or stacked |
| BarList | A ranked list of names and amounts |
| DonutChart | One total split into two to five parts |
| ProgressRing | One share of a goal |
| Sparkline | The direction of a number, beside it |
| Heatmap | When something happens most |
| Reveal | Easing one or two sections in as they are reached |
| CountUp | A proven figure that rolls up when it is reached |
| ScrollProgress | How far through a long read you are |
| ScrollStory | A process told by a pinned picture |
| ImageReveal | Uncovering a photo that deserves a look |
| DatePicker (and `Calendar`, `TimeSlots`) | A day, and a time on it |
| Combobox | One or several picks from a long list |
| FormSteps | A form too long for one screen |
| SortableList | An order people choose themselves |
| Board | Work that moves through stages |
| Timeline | What happened and when |
| Chat | A conversation with a person or an assistant |
| Hero | The first screen of a page |
| FeatureGrid | What someone gets |
| Pricing | Plans to choose between |
| Testimonials | A real client's words |
| LogoRow | Real clients, by logo |
| Faq | What people ask before they buy |
| BeforeAfter | The same view, then and now |
| Gallery | Photos worth opening |
| Footer | The end of every page |
| EdgeGlow | Something is listening or working |
| ArcMove | One thing going to a new place |
| TextMorph | A short status changing word |
| Stagger | A small group the person opens |
| Genie | A card put away into a button |
| IconSwap | One control, two states |
| ExpandSearch | Search where space is tight |
| RingCheck | The moment something is finished |
| LabelRows | Short facts: a label and its words, row by row |

Also on `window.Detent`: `Icon`, `Kbd`, `accents` (the eleven names), `motion` (the numbers above as an object) and `useReducedMotion`.

### Full patterns

Four whole pages to copy from, in `patterns/` of the repo: sign-up, checkout, settings and errors. Read the nearest one before building a form or an error state.

- **Mistakes** show when somebody leaves a field, never while they type the first time. On submit, every mistake shows and focus goes to the first.
- **Give every field that can fail a hint.** The error takes its place, so the button does not move away from under a click.
- **A failed request keeps everything that was typed** and says so beside the button that failed.
- **About money, start with whether they were charged.** Put the amount on the button.
- **Switches save at once** and go back, with a toast, if saving fails. Text waits for Save.
- **Deleting for good** asks for the name of the thing, and the way out comes first.
- **Every part that loads has four states:** loading, failed with a way to try again, empty and ready. One part failing never takes the page down.

### High contrast and zoom

Selected, checked and filled states keep their meaning in Windows high contrast mode. Every component fits 320px and 200% text. Anything you add must do the same: never let a background colour be the only sign of a state.

## Iconography

Line icons on a 24 grid, 1.5 stroke, round caps and joins, drawn at 18px (14px inside a checkbox or a step). They take the colour of the text beside them and never get a colour or a tile of their own. `Detent.Icon` ships a starter set drawn for this system: `check`, `minus`, `x`, `plus`, `alert`, `info`, `home`, `inbox`, `chart`, `sliders`, `search`, `arrow`, `file`, `users`, `chevron`, `dots`, `menu`, `upload`, `trash`, `copy`, `pencil`, `calendar`, `table`, `grip`, `send`, `back`, `next`, `play`, `pause`, `mic`, `micoff`, `phone`, `sun`, `moon`. In a client project use one library with the same construction (Lucide at `strokeWidth={1.5}` matches) and do not mix sets. No emoji as icons. No logo ships with the system: set a client's name in plain type until their mark is supplied.

The dot matrix is the system's one pixel detail. It appears in the Loader and in the Flow node, and as nothing else.

## Voice and content

Plain, specific, a little dry. Write like a good label on a piece of equipment.

- Name things by what people do. Buttons say what happens, verb first: "Save changes", "Send invoice", "Delete project".
- Sentence case everywhere. No full stop on headings, labels, buttons or single-line hints.
- Say "you". Do not greet ("Welcome back").
- No exclamation marks. No hype words (seamless, effortless, unlock, supercharge, next-generation).
- Errors say what happened and how to fix it: "Add the part after the dot, like .com", "The mail server did not answer. Nothing was sent. Try again in a minute."
- A change says what it compares to: "+12% vs last month".
- Use real-looking data in previews and mocks: "14 invoices, sent Tuesday at 9:00". Never invent a metric, a testimonial or a customer logo.
- Never print success for something that did not happen. A form that is not wired up says so.
- Do not join meta with middle dots, glue an arrow onto link text, or put a dot before a label unless the thing is live.

## Do and don't

- Do keep the chrome neutral and spend the hue on the one primary action. Don't colour navigation, borders or headings with `primary`.
- Do let one thing on a page be staged. Don't fade up every section.
- Do let the squeeze say "pressed". Don't add bottom edges, bevels, inset shadows or a downward push.
- Do nest radii. Don't mix pills with squared controls.
- Do give every control its hover, focus-visible, active, disabled and loading states, as the components do. Don't remove the focus ring.
- Do keep headings at 600. Don't reach for 700 to 900, gradient text or one accented word in a headline.
- Don't use glass, neon, resting blur, or any glow but an active EdgeGlow. No particle or ray backgrounds, cursor trails or parallax. Those belong to the libraries this was studied from, not to this system.

## Re-skinning for a client

The motion, the flat controls, the radii and the neutral ramp stay. Start by looking for the client's hue among the eleven accents: if one is close enough, set `data-accent` and stop. Otherwise three things change.

1. **The hue.** Replace five tokens in both themes: `primary`, `primary-foreground`, `primary-edge`, `primary-ink`, `primary-soft`. Check them with numbers: `primary-foreground` on `primary` at 4.5:1 (use dark text on a light hue, light text on a deep one); `primary-edge` at 3:1 on `background` and `card`, and clearly darker than `primary`; `primary-ink` at 4.5:1 on `background`, `card`, `muted` and `primary-soft`. A light theme nearly always needs a deeper `primary-ink` than the fill.
2. **The display face.** Change the `display` family in `tokens.json`. It needs a 600 weight and enough character to carry a page at 40px and up. Keep Geist for text unless the client owns a text face. By default `display` and `body` are both Geist, so changing `display` alone gives a client their own headings.
3. **The neutral tint, only if the client's world asks for it.** Keep its saturation very low so no surface reads as a colour.

If the client's hue sits near a status colour (an orange brand next to `warning`, a red brand next to `destructive`), keep the brand for solid fills and statuses for tinted badges with a word, or move the status hue. Do not change the press scale, the springs or the focus ring per client: they are what makes a Detent build recognisable under any colour.

## With shadcn/ui

The colour and radius tokens use shadcn's variable names, so an existing shadcn project takes the palette by pasting the compiled values into its `:root` block and its dark block. Detent keys its themes on `data-theme`, with `dark` as the default dark one; if the project uses the `.dark` class, declare the dark values under both selectors. `--radius` is 10px. shadcn components then inherit the colours and corners; they do not get the squeeze or the springs until you use the Detent components or port those rules.

## Licensing notes

Facts, not legal advice.

- Detent is under the MIT license, Copyright Pixel Peak Labs LLC. Clients may use, change and sell what is built with it, as long as the licence text stays with the code.
- Every style, icon, figure and motion in Detent was made for it. No code, asset or exact visual design was copied from the libraries studied, so Detent carries none of their licence terms.
- Menu, Select, Combobox, Calendar and DatePicker get their keyboard, touch and screen reader behaviour from React Aria, by Adobe, under the Apache License 2.0. It is free for client work and resale. Ship `THIRD-PARTY.md` from the package with the site or its source: it holds every notice. Every other component uses no library but React.
- If you later install their components into a client project, that project takes on their licences: shadcn/ui, Uiverse and Vengeance UI are MIT. Animate UI is MIT with the Commons Clause, which means its code may not be resold as a product. Forge UI's Pro blocks and Uilora's paid components are licensed purchases with their own terms.
- Geist, by Vercel, is served by Google Fonts under the SIL Open Font License. React is MIT.

---

## Consuming this system (generated — do not edit)

Every path named below is under `project/` in this design system: read `project/api/tokens.md`, not `api/tokens.md`.

`components/bundle.js` defines `window.Detent` (73 components); `components/bundle.css` is its stylesheet; `tokens.css` is every token as a CSS variable plus `@font-face` for the fonts. `components/bundle.css` reads its variables from `tokens.css`. The bundle needs react 18 (not packed in this system: bring your own copy) (`window.React`), react-dom 18 (not packed in this system: bring your own copy) (`window.ReactDOM`), loaded before it. Build any UI by mounting these components; never hand-build a control or draw an icon the system provides.

- **Standalone page:** inline `tokens.css` and `components/bundle.css` in a `<style>`, then the library files and `components/bundle.js` as classic scripts (a file containing `</style`, `</script` or `<!--` breaks an inline element: write the sequence `<\/style`, `<\/script` or `\x3C!--` in your copy, or load that file by URL).
- **Design canvas:** bring `tokens.css`, `components/bundle.css`, `components/bundle.js` and `components/index.d.ts` (for the editor’s props panel) onto the canvas in full, as the canvas type’s design-system components reference says (a server-side copy first where it offers one); in each artboard that uses this system, right after the `support.js` line, load `tokens.css` first, then the stylesheet, then the script; skip the library files (the artboard supplies React); mount with `<x-import component-from-global-scope="Detent.<Comp>" …>`.
- **Slides deck, or any surface that cannot run the bundle:** tokens only — the values are on `api/tokens.md`; the deck takes `tokens.json` by file path for its colour pickers.

**Read, per thing:** a component’s props, parts and examples: `api/components/<Comp>.md`; token values: `api/tokens.md`. After this README, fetch the cards and fonts you need in ONE message as parallel calls — none depends on another.

**Two rules.** Before you use a thing — a component, a token group, an icon, an asset — read its card from the index below; a value you did not read from a card is a guess. `tokens.json`, `manifest.json`, `components/index.d.ts` and `design-system.json` are sources for tools: hand them over. `components/<Comp>/README.md` is the long-form second read a card links to; `SKILL.md` and `artifact-type/` beside them are authoring guidance, not needed to consume the system.

## Index (generated — do not edit)

**Tokens**

- `api/tokens.md` — Every token: surface, text, fill, border, palette, type, spacing, radius, shadow, press, control. (15.9k)

**Components** (`api/components/<Comp>.md`, 14)

- **Actions**: `Button` — A flat control that answers a press with a quick squeeze and springs back
- **Navigation**: `Tabs` — A quiet track of tabs with one highlight that slides to the tab you pick · `Stepper` — A row of steps for a flow with a fixed order, with the current step outlined · `Dock` — Primary navigation as a short row of keys
- **Inputs**: `Switch` — An on or off setting that takes effect at once: a flat thumb that slides in a track · `Checkbox` — A small box that squeezes when pressed as the check is wiped in · `Field` — A labelled text input with room for a hint and an error that says how to fix it
- **Surfaces**: `Card` — A surface for one thing · `Badge` — A short, quiet label for a state or a count
- **Feedback**: `SlidingNumber` — A number whose digits roll to their new value · `Toast` — A short message that slides into a stack and leaves it without making its neighbours jump · `Loader` — A small sign that work is in progress, in two shapes: a 3 by 3 dot matrix, and three tiles hopping in turn
- **Moments**: `KineticText` — The one staged moment a page gets: a headline whose words land one after another · `Flow` — A line figure for a process: several sources stream into one node, the node fills as work completes, and one result comes out
