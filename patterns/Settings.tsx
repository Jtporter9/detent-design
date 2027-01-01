import { useState } from 'react';
import { Alert, Button, Dialog, Field, Select, Switch, Toaster, useToasts } from '@pixelpeaklabs/detent';
import { useSend } from './use-send';

export interface Profile { name: string; email: string; timezone: string }
interface Props {
  profile: Profile; timezones: { value: string; label: string }[]; notices: { id: string; label: string; hint: string; on: boolean }[];
  /** What the person types to confirm. Use the workspace's own name. */
  workspace: string;
  onSaveProfile: (p: Profile) => Promise<void>; onNotice: (id: string, on: boolean) => Promise<void>; onDelete: () => Promise<void>;
}
export function Settings({ profile, timezones, notices, workspace, onSaveProfile, onNotice, onDelete }: Props) {
  const [saved, setSaved] = useState(profile); const [draft, setDraft] = useState(profile); const [on, setOn] = useState(() => Object.fromEntries(notices.map((n) => [n.id, n.on])));
  const [asking, setAsking] = useState(false); const [typed, setTyped] = useState(''); const { toasts, push, dismiss } = useToasts(); const save = useSend(); const remove = useSend();
  const dirty = JSON.stringify(saved) !== JSON.stringify(draft); const put = (k: keyof Profile) => (v: string) => setDraft((d) => ({ ...d, [k]: v }));

  // a switch applies at once. If saving fails it goes back, and says so
  async function flip(id: string, label: string, next: boolean) {
    setOn((o) => ({ ...o, [id]: next }));
    try { await onNotice(id, next); } catch { setOn((o) => ({ ...o, [id]: !next })); push({ tone: 'destructive', title: `${label} was not changed`, text: 'We could not reach the server. Try again in a moment.' }); }
  }
  return (
    <div className="pt-settings">
      <h1 className="pt-title">Settings</h1>
      <form className="pt-part" onSubmit={(e) => { e.preventDefault(); void save.send(async () => { await onSaveProfile(draft); setSaved(draft); push({ tone: 'success', title: 'Profile saved' }); }); }}>
        <div><h2 className="pt-head">Profile</h2><p className="pt-text">Shown on invoices and replies.</p></div>
        <div className="pt-stack">
          <Field label="Name" autoComplete="name" required value={draft.name} onChange={(e) => put('name')(e.target.value)} />
          <Field label="Email" type="email" autoComplete="email" required value={draft.email} onChange={(e) => put('email')(e.target.value)} hint="Changing this sends a link to the new address first" />
          <Select label="Time zone" options={timezones} value={draft.timezone} onValueChange={put('timezone')} />
          {save.problem ? <Alert tone="destructive" title="Your changes are not saved">{save.problem}</Alert> : null}
          {/* always there, so nothing jumps. Off until there is something to save */}
          <div className="pt-row"><Button type="submit" variant="primary" disabled={!dirty} state={save.busy ? 'loading' : 'idle'} loadingLabel="Saving">Save changes</Button>
            {dirty ? <Button variant="ghost" onClick={() => { setDraft(saved); save.clear(); }}>Undo</Button> : null}<span className="pt-small" role="status">{dirty ? 'You have unsaved changes' : ''}</span></div>
        </div>
      </form>
      <section className="pt-part"><div><h2 className="pt-head">Notices</h2><p className="pt-text">These save as you switch them.</p></div>
        <div className="pt-stack">{notices.map((n) => <Switch key={n.id} label={n.label} hint={n.hint} checked={on[n.id]} onCheckedChange={(v) => void flip(n.id, n.label, v)} />)}</div></section>
      <section className="pt-part"><div><h2 className="pt-head">Delete workspace</h2><p className="pt-text">Removes every invoice and file for everyone. It cannot be undone.</p></div>
        <div><Button variant="destructive" onClick={() => { setTyped(''); remove.clear(); setAsking(true); }}>Delete workspace</Button></div></section>
      <Dialog open={asking} onOpenChange={setAsking} title={`Delete ${workspace}?`} text="Every invoice, file and member goes with it. This cannot be undone." footer={<><Button variant="ghost" onClick={() => setAsking(false)}>Keep it</Button>
        <Button variant="destructive" disabled={typed.trim() !== workspace} state={remove.busy ? 'loading' : 'idle'} loadingLabel="Deleting" onClick={() => void remove.send(async () => { await onDelete(); setAsking(false); })}>Delete for good</Button></>}>
        <div className="pt-stack"><Field label={`Type ${workspace} to confirm`} autoComplete="off" value={typed} onChange={(e) => setTyped(e.target.value)} />{remove.problem ? <Alert tone="destructive" title="Nothing was deleted">{remove.problem}</Alert> : null}</div>
      </Dialog>
      <Toaster toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
