import { Component, useCallback, useEffect, useState, type ReactNode } from 'react';
import { Alert, Button, EmptyState, Skeleton } from '@pixelpeaklabs/detent';

/** A whole page with one message: not found, no access, down for work. Say what happened, then the one useful way on. */
export function PageMessage({ title, children, action, code }: { title: string; children: ReactNode; action: ReactNode; code?: string }) {
  return <section className="pt-message"><h1 className="pt-title">{title}</h1><p className="pt-text">{children}</p><div className="pt-row">{action}</div>{code ? <p className="pt-small">If you write to us, mention {code}.</p> : null}</section>;
}

/** Loads one part of a page. The rest stays usable when this part is slow, fails or is empty. */
export function Load<T>({ what, load, empty, children }: { what: string; load: () => Promise<T[]>; empty: { title: string; text: string; action?: ReactNode }; children: (rows: T[]) => ReactNode }) {
  const [state, setState] = useState<{ at: 'loading' | 'failed' | 'ready'; rows: T[] }>({ at: 'loading', rows: [] });
  const run = useCallback(() => { let live = true; setState({ at: 'loading', rows: [] }); load().then((rows) => live && setState({ at: 'ready', rows }), () => live && setState({ at: 'failed', rows: [] })); return () => { live = false; }; }, [load]);
  useEffect(run, [run]);
  if (state.at === 'loading') return <Skeleton variant="row" rows={3} label={`Loading ${what}`} />;
  if (state.at === 'failed') return <Alert tone="destructive" title={`We could not load ${what}`} action={<Button size="sm" onClick={run}>Try again</Button>}>The rest of this page still works.</Alert>;
  if (!state.rows.length) return <EmptyState title={empty.title} text={empty.text} action={empty.action} />;
  return <>{children(state.rows)}</>;
}

/** Says when the connection drops, and when it is back. Put it once, at the top of the app. */
export function OfflineNotice() {
  const [online, setOnline] = useState(true);
  useEffect(() => { const set = () => setOnline(navigator.onLine); set(); window.addEventListener('online', set); window.addEventListener('offline', set); return () => { window.removeEventListener('online', set); window.removeEventListener('offline', set); }; }, []);
  return online ? null : <Alert tone="warning" title="You are offline">You can keep reading. Changes will not save until you are back.</Alert>;
}

/** Catches a crash in one part of the page so the whole screen does not go white. Send the error to your logs in onError. */
export class Guard extends Component<{ children: ReactNode; what: string; onError?: (e: Error) => void }, { broken: boolean }> {
  state = { broken: false };
  static getDerivedStateFromError() { return { broken: true }; }
  componentDidCatch(e: Error) { this.props.onError?.(e); }
  render() { return this.state.broken ? <Alert tone="destructive" title={`${this.props.what} stopped working`} action={<Button size="sm" onClick={() => this.setState({ broken: false })}>Open it again</Button>}>We have been told about it. Nothing you saved is lost.</Alert> : this.props.children; }
}
