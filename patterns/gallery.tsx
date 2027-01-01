import { useCallback, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Button, LabelRows, Menu, Tabs } from '@pixelpeaklabs/detent';
import { Checkout } from './Checkout'; import { Guard, Load, PageMessage } from './Errors'; import { Settings } from './Settings'; import { EmailTaken, SignUp } from './SignUp';

const wait = (ms = 700) => new Promise((r) => setTimeout(r, ms));
const WHY: Record<string, string[]> = {
  signup: ['One column and two fields. Every extra field loses people.', 'A mistake shows when you leave a field, not while you type. On submit, focus goes to the first one.', 'Each field has a hint that the error replaces. Without it, the error pushes the button away as you click.', 'If the email is in use, the way to sign in is inside the message.', 'A failed request keeps what was typed.'],
  checkout: ['The button says the price. Nobody should be surprised by the amount.', 'Errors about payment start with whether you were charged, and sit beside the button.', 'The card form is your payment provider’s. Never build card fields.', 'A retry sends the same key, so nobody pays twice.'],
  settings: ['Switches save at once and go back if saving fails. Text waits for Save.', 'Save is always visible and turns on when there is something to save, so nothing jumps.', 'Deleting asks you to type the name, and the safe choice comes first.'],
  errors: ['Say what happened, then the one useful way on. No codes up front, no apology paragraphs.', 'One part failing never takes the page down.', 'Loading, failed, empty and ready are all designed, because people will see all four.'],
};
function Errors({ fail }: { fail: boolean }) {
  const [view, setView] = useState('part'); const [boom, setBoom] = useState(false);
  const load = useCallback(async () => { await wait(); if (fail) throw new Error(); return view === 'none' ? [] : ['Invoice 1042, Paid', 'Invoice 1043, Sent', 'Invoice 1044, Draft']; }, [fail, view]);
  const Bad = () => { if (boom) { setTimeout(() => setBoom(false)); throw new Error('demo'); } return <Button onClick={() => setBoom(true)}>Crash this part</Button>; };
  return <div className="pt-stack" style={{ maxWidth: 720, marginInline: 'auto' }}>
    <Tabs label="Kind of error" value={view} onValueChange={setView} items={[{ value: 'part', label: 'One part' }, { value: 'none', label: 'Empty' }, { value: 'lost', label: 'Not found' }, { value: 'locked', label: 'No access' }, { value: 'crash', label: 'Crash' }]} />
    {view === 'lost' ? <PageMessage title="This page is not here" action={<Button variant="primary" href="#checkout">Go to your invoices</Button>}>The link may be old, or the invoice was deleted.</PageMessage>
      : view === 'locked' ? <PageMessage title="You need access to Northfield" action={<Button variant="primary" action={() => wait()} loadingLabel="Asking" doneLabel="Asked">Ask for access</Button>} code="NF-204">Ana Whitlock owns this workspace. She gets an email when you ask.</PageMessage>
        : view === 'crash' ? <Guard what="The chart"><Bad /></Guard>
          : <><h1 className="pt-title">Invoices</h1><Load key={`${view}${fail}`} what="your invoices" load={load} empty={{ title: 'No invoices yet', text: 'The first one you send shows up here.', action: <Button variant="primary">New invoice</Button> }}>{(rows) => <LabelRows label="Invoices" items={rows.map((r) => ({ id: r, label: r.split(', ')[1], text: r.split(',')[0] }))} />}</Load></>}
  </div>;
}
function App() {
  const [page, setPage] = useState(() => location.hash.slice(1) || 'signup'); const [fail, setFail] = useState(false); const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark');
  const server = async () => { await wait(); if (fail) throw new Error('We could not reach the server. Check your connection and try again.'); };
  const go = (v: string) => { setPage(v); history.replaceState(null, '', `#${v}`); };
  return <div className="pg">
    <header className="pg-bar"><Tabs label="Pattern" value={page} onValueChange={go} items={[{ value: 'signup', label: 'Sign-up' }, { value: 'checkout', label: 'Checkout' }, { value: 'settings', label: 'Settings' }, { value: 'errors', label: 'Errors' }]} />
      <Menu label="Demo options" align="end" trigger={<Button>Options</Button>} items={[{ id: 'fail', label: 'Make requests fail', control: 'switch', checked: fail, onSelect: () => setFail(!fail) }, { id: 'dark', label: 'Dark theme', icon: dark ? 'moon' : 'sun', control: 'switch', checked: dark, onSelect: () => { document.documentElement.dataset.theme = dark ? 'light' : 'dark'; setDark(!dark); } }]} /></header>
    <main className="pg-main" key={page}>
      {page === 'signup' ? <SignUp product="Northfield" signInHref="#signup" onResend={server} onSignUp={async (email) => { await server(); if (email.startsWith('taken@')) throw new EmailTaken(); }} /> : null}
      {page === 'checkout' ? <Checkout lines={[{ name: 'Canyon print', detail: '16 by 24, matte', cents: 14800 }, { name: 'Oak frame', cents: 9200 }]} deliveries={[{ value: 'ground', label: 'Ground', hint: 'Five to seven days', cents: 0 }, { value: 'fast', label: 'Two-day', hint: 'Order before 2 PM', cents: 2400 }]} regions={[{ value: 'AZ', label: 'Arizona' }, { value: 'CO', label: 'Colorado' }, { value: 'ID', label: 'Idaho' }, { value: 'NV', label: 'Nevada' }, { value: 'UT', label: 'Utah' }]} taxCents={(o) => (o.region === 'UT' ? 1716 : 0)}
        payment={<div className="pg-slot">Your payment provider’s card form goes here</div>} onPay={async () => { await wait(900); if (fail) throw new Error('The bank declined this card. Try another card, or call the number on the back.'); return 'NF-2044'; }} /> : null}
      {page === 'settings' ? <Settings workspace="Northfield" profile={{ name: 'Ana Whitlock', email: 'ana@example.com', timezone: 'mt' }} timezones={[{ value: 'pt', label: 'Pacific' }, { value: 'mt', label: 'Mountain' }, { value: 'ct', label: 'Central' }, { value: 'et', label: 'Eastern' }]} notices={[{ id: 'paid', label: 'Invoice paid', hint: 'An email each time money arrives', on: true }, { id: 'week', label: 'Weekly summary', hint: 'Mondays at 9:00', on: false }]} onSaveProfile={server} onNotice={server} onDelete={server} /> : null}
      {page === 'errors' ? <Errors fail={fail} /> : null}
    </main>
    <footer className="pg-why"><h2 className="pt-head">Why it works this way</h2><ul>{WHY[page].map((w) => <li key={w}>{w}</li>)}</ul><p className="pt-small">Sample names and prices. Nothing here is sent anywhere.{page === 'signup' ? ' Try taken@example.com to see an email that is in use.' : ''}</p></footer>
  </div>;
}
createRoot(document.getElementById('root')!).render(<App />);
