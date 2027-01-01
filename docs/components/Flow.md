# Flow

A line figure for a process: several sources stream into one node, the node fills as work completes, and one result comes out.

## You provide
- `sources`: up to five short names (20 characters each at most).
- `node`: what the step is called ("Reconcile"). `output`: what comes out ("March report").
- `progress`: 0 to 1, from your real job. `active`: whether it is running now.

## Rules
- Drive it with real progress. Do not loop it as decoration and do not show it running when nothing is.
- It is a diagram of your system, so name the parts as the product does.
- Lines and outlines are `input`; the node is `card` with a `foreground` outline; the streams and the lit cells are `primary-ink`. When the output is ready its outline and line turn `foreground` and it gets a check.
- It needs 520px of width to read as a figure. Narrower than `minWidth` (520), it renders the same progress as a `Progress` bar by itself.

## Motion
While `active`, one dot per source travels its line (1.5s a pass, offset per line). The nine cells light in order as `progress` grows. At 1, a single dot crosses to the output. With reduced motion nothing travels: the cells and the check still tell the state.

## Where the idea came from
Streams running into a central node that emits a result is the idea kept from Forge UI's Export Reactor block. Redrawn as a flat line figure in this system's tokens.
