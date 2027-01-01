# KineticText

The one staged moment a page gets: a headline whose words land one after another. Ships with `KineticSwap`, a word that rolls through a short list.

## You provide
- `text`: the headline, seven words or fewer. `as`: the tag (`h1` by default).
- `className`: a display text style: `hero`, `display` or `headline`.
- `replay`: change this number to play it again. `play={false}` renders it still.
- `<Detent.KineticSwap words={[...]} />` inside a sentence: it steps through the words every `interval` ms (2200) and stops on the last one. `loop` keeps it going; then also give people a pause control and pass `paused`.

## Rules
- Once per page, on the line that matters most. Nothing else on the page is staged.
- The whole sequence fits in `--dt-dur-hero` (640ms): the stagger shortens as the headline gets longer.
- The text is real text: readable with scripts off after render, one colour, one weight. No gradient, no single accented word.
- Put the fixed, most important word last in `KineticSwap`: it is the one people are left with, and the one screen readers hear.

## Motion
Each word rises 0.32em and fades in on `--dt-spring-pop`, 36ms apart at most. The swap rolls on `--dt-spring-glide` and pauses under the pointer. Reduced motion shows the finished headline and the last word.

## Where the idea came from
Kinetic text for a hero is the idea kept from Vengeance UI's flip and morph text. The blur, the character scramble and the endless loop were left behind.
