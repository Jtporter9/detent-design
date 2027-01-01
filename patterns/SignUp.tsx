import { useRef, useState } from 'react';
import { Alert, Button, Field } from '@pixelpeaklabs/detent';
import { focusFirstError, useSend } from './use-send';

export class EmailTaken extends Error {}

interface Props {
  product: string;
  /** Throw EmailTaken if there is an account already. Throw an Error with plain words for anything else. */
  onSignUp: (email: string, password: string) => Promise<void>;
  onResend: (email: string) => Promise<void>;
  signInHref: string;
}
const emailError = (v: string) => (/^\S+@\S+\.\S+$/.test(v) ? '' : v ? 'Add the full address, like ana@example.com' : 'Enter your email');
const passwordError = (v: string) => (v.length >= 12 ? '' : `Use at least 12 characters. You have ${v.length}.`);

export function SignUp({ product, onSignUp, onResend, signInHref }: Props) {
  const [email, setEmail] = useState(''); const [password, setPassword] = useState('');
  const [shown, setShown] = useState(false); const [left, setLeft] = useState<Record<string, boolean>>({});
  const [taken, setTaken] = useState(''); const [sent, setSent] = useState(false);
  const form = useRef<HTMLFormElement>(null); const { busy, problem, send } = useSend();

  // a mistake shows once somebody leaves the field, never while they are still typing the first time
  const wrong = { email: left.email ? emailError(email) : '', password: left.password ? passwordError(password) : '' };
  const inUse = taken !== '' && taken === email;

  if (sent) return <CheckEmail email={email} onResend={onResend} onChange={() => setSent(false)} />;
  return (
    <form ref={form} className="pt-narrow pt-stack" noValidate onSubmit={(e) => {
      e.preventDefault(); setLeft({ email: true, password: true });
      if (emailError(email) || passwordError(password) || inUse) { focusFirstError(form.current); return; }
      void send(async () => {
        try { await onSignUp(email, password); setSent(true); } catch (err) {
          if (!(err instanceof EmailTaken)) throw err;
          setTaken(email); focusFirstError(form.current);
        }
      });
    }}>
      <div><h1 className="pt-title">Create your {product} account</h1><p className="pt-text">Free for 14 days. No card needed.</p></div>
      {problem ? <Alert tone="destructive" title="Your account was not created">{problem} What you typed is still here.</Alert> : null}
      <Field label="Email" name="email" type="email" autoComplete="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} onBlur={() => email && setLeft((l) => ({ ...l, email: true }))}
        // the hint is not decoration: an error takes its place, so the button never moves away from under a click
        hint="We send a link here to finish" error={inUse ? <>There is an account with this email. <a className="pt-link" href={signInHref}>Sign in instead</a></> : wrong.email || undefined} />
      <div className="pt-pass">
        <Field label="Password" name="password" type={shown ? 'text' : 'password'} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} onBlur={() => password && setLeft((l) => ({ ...l, password: true }))}
          hint="At least 12 characters. A few words in a row works well." error={wrong.password || undefined} />
        <Button size="sm" variant="ghost" className="pt-pass__show" aria-pressed={shown} onClick={() => setShown(!shown)}>{shown ? 'Hide password' : 'Show password'}</Button>
      </div>
      <Button type="submit" variant="primary" size="lg" block state={busy ? 'loading' : 'idle'} loadingLabel="Creating your account">Create account</Button>
      <p className="pt-small">Have an account? <a className="pt-link" href={signInHref}>Sign in</a></p>
    </form>
  );
}

function CheckEmail({ email, onResend, onChange }: { email: string; onResend: Props['onResend']; onChange: () => void }) {
  const [again, setAgain] = useState(false); const { busy, problem, send } = useSend();
  return (
    <section className="pt-narrow pt-stack">
      {/* the page changed under the person: take focus to the new heading so it is read out */}
      <div><h1 className="pt-title" tabIndex={-1} ref={(el) => { if (el && !el.dataset.seen) { el.dataset.seen = '1'; el.focus(); } }}>Check your email</h1>
        <p className="pt-text">We sent a link to <strong>{email}</strong>. Open it within an hour to finish.</p></div>
      {problem ? <Alert tone="destructive" title="The email was not sent">{problem}</Alert> : null}
      <p className="pt-small" role="status">{again ? 'Sent again. It can take a minute, and it may be in spam.' : 'Nothing there after a minute? Look in spam, or send it again.'}</p>
      <div className="pt-row"><Button state={busy ? 'loading' : 'idle'} loadingLabel="Sending" disabled={again} onClick={() => void send(async () => { await onResend(email); setAgain(true); })}>Send it again</Button>
        <Button variant="ghost" onClick={onChange}>Use another email</Button></div>
    </section>
  );
}
