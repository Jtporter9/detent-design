import { useRef, useState, type ReactNode } from 'react';
import { Alert, Button, Card, Field, LabelRows, RadioGroup, Select } from '@pixelpeaklabs/detent';
import { focusFirstError, useSend } from './use-send';

export interface Line { name: string; detail?: string; cents: number }
export interface Delivery { value: string; label: string; hint: string; cents: number }
export interface Order { email: string; name: string; street: string; city: string; region: string; postcode: string; delivery: string }
interface Props {
  lines: Line[]; deliveries: Delivery[]; regions: { value: string; label: string }[]; taxCents: (order: Partial<Order>) => number;
  /** The card form from your payment provider (Stripe Payment Element, Square, and so on). Never build card fields yourself. */
  payment: ReactNode;
  /** Resolves with the order number. Send the same idempotency key on a retry so nobody is charged twice. */
  onPay: (order: Order, key: string) => Promise<string>;
}
const money = (c: number) => (c / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' });
const NEED: Record<keyof Omit<Order, 'delivery'>, string> = { email: 'Enter an email for the receipt', name: 'Enter the name on the parcel', street: 'Enter a street and number', city: 'Enter a city', region: 'Choose a state', postcode: 'Enter a ZIP code' };

export function Checkout({ lines, deliveries, regions, taxCents, payment, onPay }: Props) {
  const [order, setOrder] = useState<Order>({ email: '', name: '', street: '', city: '', region: '', postcode: '', delivery: deliveries[0].value });
  const [tried, setTried] = useState(false); const [number, setNumber] = useState('');
  const form = useRef<HTMLFormElement>(null); const key = useRef(crypto.randomUUID()); const { busy, problem, send } = useSend();
  const set = (k: keyof Order) => (v: string) => setOrder((o) => ({ ...o, [k]: v }));
  const text = (k: keyof typeof NEED) => ({ name: k, value: order[k], onChange: (e: { target: { value: string } }) => set(k)(e.target.value), error: tried && !order[k].trim() ? NEED[k] : undefined });
  const ship = deliveries.find((d) => d.value === order.delivery) ?? deliveries[0];
  const goods = lines.reduce((n, l) => n + l.cents, 0); const tax = taxCents(order); const total = goods + ship.cents + tax;
  const missing = (Object.keys(NEED) as (keyof typeof NEED)[]).filter((k) => !order[k].trim());

  const summary = (
    <Card title="Your order">
      <LabelRows label="Items" items={lines.map((l) => ({ id: l.name, label: money(l.cents), text: l.detail ? `${l.name}, ${l.detail}` : l.name }))} />
      <dl className="pt-sums"><div><dt>Delivery</dt><dd>{ship.cents ? money(ship.cents) : 'Free'}</dd></div><div><dt>Tax</dt><dd>{money(tax)}</dd></div><div className="pt-sums__total"><dt>Total</dt><dd aria-live="polite">{money(total)}</dd></div></dl>
    </Card>
  );
  if (number) return (
    <section className="pt-narrow pt-stack">
      <div><h1 className="pt-title" tabIndex={-1} ref={(el) => { if (el && !el.dataset.seen) { el.dataset.seen = '1'; el.focus(); } }}>Thank you, {order.name.split(' ')[0]}</h1><p className="pt-text">Order {number} is paid. The receipt is on its way to {order.email}.</p></div>{summary}
    </section>
  );
  return (
    <form ref={form} className="pt-checkout" noValidate onSubmit={(e) => {
      e.preventDefault(); setTried(true); if (missing.length) { focusFirstError(form.current); return; }
      void send(async () => setNumber(await onPay(order, key.current)));
    }}>
      <div className="pt-stack">
        <h1 className="pt-title">Checkout</h1>
        {tried && missing.length ? <Alert tone="destructive" title={missing.length === 1 ? 'One thing is missing' : `${missing.length} things are missing`}>They are marked below.</Alert> : null}
        <fieldset className="pt-set"><legend className="pt-legend">Where it goes</legend>
          <Field label="Email" type="email" autoComplete="email" hint="For the receipt and tracking" {...text('email')} />
          <Field label="Full name" autoComplete="name" {...text('name')} />
          <Field label="Street address" autoComplete="street-address" {...text('street')} />
          <div className="pt-cols"><Field label="City" autoComplete="address-level2" {...text('city')} />
            <Select label="State" name="region" options={regions} value={order.region || undefined} onValueChange={set('region')} placeholder="Choose" error={tried && !order.region ? NEED.region : undefined} />
            <Field label="ZIP code" autoComplete="postal-code" inputMode="numeric" {...text('postcode')} /></div>
        </fieldset>
        <RadioGroup label="Delivery" value={order.delivery} onValueChange={set('delivery')} variant="cards" columns={2} options={deliveries.map((d) => ({ value: d.value, label: d.label, hint: d.hint, meta: d.cents ? money(d.cents) : 'Free' }))} />
        <fieldset className="pt-set"><legend className="pt-legend">Payment</legend>{payment}</fieldset>
      </div>
      <aside className="pt-stack pt-side">{summary}
        {/* beside the button, because that is where people are looking when it fails */}
        {problem ? <Alert tone="destructive" title="You have not been charged">{problem}</Alert> : null}
        <Button type="submit" variant="primary" size="lg" block state={busy ? 'loading' : 'idle'} loadingLabel="Paying">{`Pay ${money(total)}`}</Button>
      </aside>
    </form>
  );
}
