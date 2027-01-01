// Automated accessibility rules (axe-core) on every preview, light and dark. It catches about half of what can go
// wrong; the other half is docs/screen-readers.md, by hand.
const fs = require('fs'); const L = require('./lib.js'); const axe = L.read(require.resolve('axe-core/axe.min.js'));
// rules about whole pages, which a component preview is not
const off = ['region', 'page-has-heading-one', 'landmark-one-main', 'heading-order', 'bypass', 'document-title', 'landmark-unique', 'landmark-contentinfo-is-top-level'];
(async () => {
  const b = await L.browser.launch(); let pass = 0; let fail = 0;
  for (const n of L.names()) for (const t of ['light', 'dark']) {
    const c = await b.newContext({ viewport: { width: 880, height: 700 }, reducedMotion: 'reduce' }); const p = await c.newPage(); await p.goto('file://' + L.shot(n, t)); await p.waitForTimeout(500); await p.evaluate(axe);
    const r = await p.evaluate((rules) => window.axe.run({ exclude: [['.dt-btn__label[aria-hidden]']] }, { rules: Object.fromEntries(rules.map((x) => [x, { enabled: false }])), resultTypes: ['violations'] }), off);
    if (r.violations.length) { fail += 1; console.log('FAIL', n, t, JSON.stringify(r.violations.map((v) => [v.id, v.nodes.length, v.nodes[0].html.slice(0, 160), (v.nodes[0].any[0] || v.nodes[0].all[0] || {}).message]))); } else pass += 1;
    await c.close();
  }
  await b.close(); console.log(`${pass} pass, ${fail} fail`); process.exit(fail ? 1 : 0);
})();
