// Previews for the second set of inputs, in the shape of the P entries in mkpreviews.js.
module.exports = {
  Select: ['Inputs', 380, `
function Demo() {
  var terms = [
    { value: '7', label: 'Net 7', hint: 'Due a week after sending' },
    { value: '15', label: 'Net 15' },
    { value: '30', label: 'Net 30', hint: 'The studio default' },
    { value: '45', label: 'Net 45' },
    { value: '60', label: 'Net 60', disabled: true, hint: 'Needs owner approval' }
  ];
  var clients = [{ value: 'northfield', label: 'Northfield Dental' }, { value: 'harbor', label: 'Harbor Coffee' }, { value: 'alder', label: 'Alder and Pine' }];
  var accounts = [{ value: 'main', label: 'Main checking' }, { value: 'tax', label: 'Tax savings' }];
  var s = useState(undefined); var account = s[0], setAccount = s[1];
  var col = { width: '248px', maxWidth: '100%' };
  return h('div', { className: 'dt-stage select-stage', style: { alignItems: 'flex-start', alignContent: 'flex-start' } },
    h('style', null, '.select-stage { min-height: 380px; } @media (max-width: 860px) { .select-stage { min-height: 620px; } }'),
    h('div', { style: col }, h(D.Select, { label: 'Client', options: clients, defaultValue: 'northfield', hint: 'Shown at the top of the invoice' })),
    h('div', { style: col }, h(D.Select, { label: 'Payout account', options: accounts, value: account, onValueChange: setAccount, placeholder: 'Choose an account', hint: 'Payouts land here', error: account ? undefined : 'Choose an account to continue' })),
    h('div', { style: col }, h(D.Select, { label: 'Payment terms', options: terms, defaultValue: '30', defaultOpen: true })));
}`],
  RadioGroup: ['Inputs', 396, `
function Demo() {
  return h('div', { className: 'dt-stage dt-stage--stack', style: { alignItems: 'stretch', gap: '32px' } },
    h(D.RadioGroup, { label: 'Plan', variant: 'cards', columns: 3, defaultValue: 'studio', options: [
      { value: 'solo', label: 'Solo', hint: 'One person, 20 invoices a month', meta: '$12' },
      { value: 'studio', label: 'Studio', hint: 'Up to six people, no invoice limit', meta: '$29' },
      { value: 'agency', label: 'Agency', hint: 'Client workspaces and approvals', meta: '$79' }
    ] }),
    h(D.RadioGroup, { label: 'Send reminders', defaultValue: 'before', options: [
      { value: 'before', label: 'Three days before the due date' },
      { value: 'after', label: 'The day after it is due', hint: 'Only for invoices that are still unpaid' },
      { value: 'text', label: 'By text message', hint: 'Add a phone number to turn this on', disabled: true }
    ] }));
}`],
  Slider: ['Inputs', 336, `
function Demo() {
  var s = useState(40); var deposit = s[0], setDeposit = s[1];
  var usd = { style: 'currency', currency: 'USD', maximumFractionDigits: 0 };
  var due = new Intl.NumberFormat('en-US', usd).format(4200 * deposit / 100);
  return h('div', { className: 'dt-stage dt-stage--stack', style: { alignItems: 'stretch', maxWidth: '480px' } },
    h(D.Slider, { label: 'Deposit', value: deposit, onValueChange: setDeposit, step: 5, suffix: '%', hint: due + ' due up front on a $4,200 project' }),
    h(D.Slider, { label: 'Monthly budget', defaultValue: 2400, min: 500, max: 6000, step: 100, format: usd }),
    h(D.Slider, { label: 'Late fee', defaultValue: 1.5, min: 0, max: 5, step: 0.5, format: { minimumFractionDigits: 1 }, suffix: '%', disabled: true, hint: 'Set by your account owner' }));
}`],
  NumberField: ['Inputs', 206, `
function Demo() {
  var a = useState(12); var hours = a[0], setHours = a[1];
  var b = useState(1.5); var rush = b[0], setRush = b[1];
  var total = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  return h('div', { className: 'dt-stage dt-stage--stack' },
    h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '32px' } },
      h(D.NumberField, { label: 'Hours', value: hours, onValueChange: setHours, min: 0, max: 80, hint: 'Up to 80 a week' }),
      h(D.NumberField, { label: 'Rush multiplier', value: rush, onValueChange: setRush, min: 1, max: 3, step: 0.25, hint: 'In steps of 0.25' }),
      h(D.NumberField, { label: 'Seats', defaultValue: 6, disabled: true, hint: 'Set by your plan' })),
    h('p', { className: 'dt-stage__note' }, 'At $95 an hour that is ' + total.format(hours * rush * 95) + '. Hold a key to keep counting.'));
}`],
  FileDrop: ['Inputs', 388, `
function Demo() {
  return h('div', { className: 'dt-stage dt-stage--stack', style: { alignItems: 'stretch', maxWidth: '560px', gap: '16px' } },
    h(D.FileDrop, { label: 'Drop receipts here', hint: 'PDF, PNG or JPG', accept: '.pdf,.png,.jpg', defaultFiles: [
      { name: 'northfield-hosting-march.pdf', size: 184320 },
      { name: 'print-proofs-receipt.jpg', size: 2411725 }
    ] }),
    h('p', { className: 'dt-stage__note' }, 'Nothing uploads in this demo. The list only shows what you picked.'));
}`],
  AccentPicker: ['Color', 452, `
function Demo() {
  var s = useState('pine'); var hue = s[0], setHue = s[1];
  var p = useState(9); var paid = p[0], setPaid = p[1];
  return h('div', { className: 'dt-stage dt-stage--stack', style: { alignItems: 'stretch' } },
    h('div', { 'data-accent': hue, style: { display: 'flex', flexWrap: 'wrap', gap: '32px', alignItems: 'flex-start' } },
      h('div', { style: { flex: '0 0 auto', width: '212px', display: 'grid', gap: '16px' } },
        h(D.AccentPicker, { label: 'Client accent', value: hue, onValueChange: setHue }),
        h('p', { className: 'dt-stage__note' }, 'Pick a hue. Everything in the panel follows it, in every theme.')),
      h('div', { style: { flex: '1 1 300px', minWidth: 0, boxSizing: 'border-box', display: 'grid', gap: '20px', padding: '24px', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', background: 'var(--card)' } },
        h('div', { style: { display: 'flex', alignItems: 'center', gap: '12px' } },
          h(D.Avatar, { name: 'Northfield Dental', hue: hue }),
          h('div', { style: { flex: 1, minWidth: 0 } },
            h('div', { style: { fontWeight: 500 } }, 'Northfield Dental'),
            h('div', { className: 'dt-stage__note' }, 'March invoice run')),
          h(D.Badge, { hue: hue }, 'Retainer')),
        h('div', null,
          h('div', { style: { fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '32px', lineHeight: '40px' } }, h(D.SlidingNumber, { value: paid * 420, format: { style: 'currency', currency: 'USD', maximumFractionDigits: 0 } })),
          h('p', { className: 'dt-stage__note' }, paid + ' of 14 invoices paid')),
        h(D.Progress, { label: 'Collected', value: paid / 14 * 100 }),
        h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '12px 24px' } },
          h(D.Switch, { label: 'Email receipts', defaultChecked: true }),
          h(D.Checkbox, { label: 'Attach timesheet', defaultChecked: true })),
        h('div', { className: 'dt-row' },
          h(D.Button, { variant: 'primary', disabled: paid === 14, onClick: function () { setPaid(paid + 1); } }, 'Mark one paid'),
          h(D.Button, { variant: 'ghost', onClick: function () { setPaid(9); } }, 'Reset')))),
    h('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '8px' } }, D.accents.map(function (name) {
      return h(D.Badge, { key: name, hue: name }, name.charAt(0).toUpperCase() + name.slice(1));
    })));
}`],
};
