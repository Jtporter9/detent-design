import { useRef, useState } from 'react';

/** Runs one request at a time. Keeps what the person typed, and turns a dropped connection into words. */
export function useSend() {
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const running = useRef(false);
  async function send(work: () => Promise<void>) {
    if (running.current) return; // a second press while the first is on its way does nothing
    running.current = true; setBusy(true); setProblem(null);
    try { await work(); } catch (e) {
      setProblem(e instanceof Error && e.message ? e.message : 'We could not reach the server. Check your connection and try again.');
    } finally { running.current = false; setBusy(false); }
  }
  return { busy, problem, send, clear: () => setProblem(null) };
}

/** Moves to the first control marked invalid, so nobody has to hunt for it. Call it after the errors are on screen. */
export function focusFirstError(form: HTMLElement | null) {
  requestAnimationFrame(() => form?.querySelector<HTMLElement>('[aria-invalid="true"], [data-invalid]')?.focus());
}
