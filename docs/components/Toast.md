# Toast

A short message that slides into a stack and leaves it without making its neighbours jump.

## You provide
- `Detent.useToasts(initial?)` returns `{ toasts, push, dismiss }`. Call `push({ tone, title, text, duration })`.
- `<Detent.Toaster toasts={toasts} onDismiss={dismiss} />` once per app. It is fixed to the bottom right; `inline` puts it in the flow.
- `tone`: `neutral`, `success` or `destructive`. `duration` in ms (5000; 0 keeps it until dismissed).

## Rules
- Toast only what the person cannot already see: a background job finishing, a failure. If the result is on screen, say nothing.
- `destructive` toasts stay until dismissed and are announced at once. They say what happened and what to do next.
- Title in four or five words; one sentence of text at most. No "Success" titles.
- The slab is `inverse` with `inverse-foreground` text, so it stands off any page without a glow. Its close button's focus ring is `inverse-foreground`.
- Timers pause while the pointer or focus is on a toast.

## Motion
In: 12px rise on `--dt-spring-glide`. Out: 16px slide and fade over `--dt-dur-pop` on `--dt-ease-in`. The toasts that remain glide to their new place with a FLIP transform on the same spring. No height is animated.

## Where the idea came from
List items animating in and out is the idea kept from Animate UI; a notification stack is the block kept from Forge UI's Notify System.
