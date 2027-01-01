# EmptyState

What a list shows before there is anything in it: a tray of keys with one missing, a line, and the way to fill it.

## You provide
- `title`: what is not here yet ("No invoices yet"). `text`: what will appear, in a sentence.
- `action`: one Button that adds the first thing.
- `icon`: a `Detent.Icon` name for the empty slot (`inbox`).

## Rules
- Say what goes here, not that something is wrong. No jokes and no apology.
- If a search or a filter emptied the list, say so and offer to clear it.
- The tray is a picture and is drawn flat, because nothing in it can be pressed. Only the `action` can.
- Do not use it for a failure: that is an Alert with a way to try again.

## Motion
None.

## Where the idea came from
The anatomy, a mark with a title, a line and an action, is from shadcn/ui. The tray is this system's own. Written from scratch, no code copied.
