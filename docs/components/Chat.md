# Chat

A conversation with a person or an assistant: messages, typing, suggested replies and a box to write in.

## You provide
- `messages`: `[{ id, from, text, name?, time?, status?, failed?, extra?, kind?, marked?, deleted? }]`, oldest first. `from` is "me" or "them". `extra` holds anything under the bubble: TimeSlots, a Card, a Button.
- `onSend(text)`. Leave it out for a read-only transcript. `typing`: true, or the words to read out.
- `suggestions`: up to three short replies. `header`, `height` (480), `placeholder`, `disabled`.

- `kind: "plain"` sets an assistant's answer as words on the page, up to 62 characters wide, under its `name` and an AI badge. People keep bubbles.
- `marked` rings a message, for example after a jump to a quoted one. `deleted` puts `text` ("Message deleted") in an outlined box.

## Rules
- Say plainly when the other side is an assistant and not a person: `kind: "plain"`, or a Badge in the header.
- Where people and an assistant share one chat, always use `kind: "plain"` for the assistant, so who is a person shows at a glance.
- Messages in a run sit 6px apart, two plain answers 16px, and a change of speaker 24px. Do not tighten them.
- To stream a reply, add the message once and keep changing its `text`.
- When someone scrolls up to read, new messages do not pull them down. A button appears instead.
- If sending fails, keep the message, set `failed` and offer to send it again in `extra`.
- `text` is shown as plain text, so nothing a visitor types can run.

## Keyboard
Enter sends, Shift and Enter starts a new line. The messages can be scrolled with the arrows.

## Motion
A new message settles in from its own side. The typing tiles hop while `typing` is on. With reduced motion messages are simply there.

## Where the idea came from
Chat threads in shadcn blocks and Forge UI demos; built with an AI receptionist in mind. Written from scratch, no code copied.
