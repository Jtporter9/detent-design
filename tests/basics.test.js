const path = require('path'); const assert = require('assert');
const {browser:chromium,S:CACHE,root:ROOT}=require('./lib.js');
const S = CACHE;
(async () => {
  const browser = await chromium.launch(); const results = []; const errs = [];
  const open = async (name, theme = 'light', opts = {}) => { const ctx = await browser.newContext({ viewport: { width: 880, height: 420 }, ...opts }); const p = await ctx.newPage(); p.on('console', (m) => { if (m.type() === 'error') errs.push(name + ': ' + m.text()); }); p.on('pageerror', (e) => errs.push(name + ': ' + e.message)); await p.goto(`file://${S}/_${name}-${theme}.html`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500); return p; };
  const ok = (name, cond, detail = '') => { results.push(`${cond ? 'ok  ' : 'FAIL'} ${name} ${detail}`); };
  let p;
  // Button
  p = await open('Button');
  const save = p.locator('.dt-btn').first();
  await save.click(); await p.waitForTimeout(250);
  ok('button loading state', (await save.getAttribute('data-state')) === 'loading' && (await save.getAttribute('aria-busy')) === 'true');
  ok('button holds still while loading', (await save.locator('.dt-btn__face').evaluate((e) => getComputedStyle(e).transform)) === 'none');
  await p.screenshot({ path: `${S}/x-button-loading.png`, clip: { x: 0, y: 0, width: 880, height: 110 } });
  await p.waitForTimeout(1500); ok('button done state', (await save.getAttribute('data-state')) === 'done', await p.locator('.dt-btn [role=status]').first().textContent());
  await p.screenshot({ path: `${S}/x-button-done.png`, clip: { x: 0, y: 0, width: 880, height: 110 } });
  await p.waitForTimeout(2100); ok('button returns to idle', (await save.getAttribute('data-state')) === 'idle');
  await p.keyboard.press('Tab'); await p.keyboard.press('Tab');
  ok('button focus ring', (await p.evaluate(() => getComputedStyle(document.activeElement).outlineStyle)) === 'solid');
  await p.screenshot({ path: `${S}/x-button-focus.png`, clip: { x: 0, y: 0, width: 880, height: 110 } });
  const b2 = p.locator('.dt-btn').nth(1); const box = await b2.boundingBox(); await p.mouse.move(box.x + 20, box.y + 15); await p.mouse.down(); await p.waitForTimeout(160);
  ok('button press squeezes to 0.97', (await b2.locator('.dt-btn__face').evaluate((e) => getComputedStyle(e).transform)) === 'matrix(0.97, 0, 0, 0.97, 0, 0)'); await p.mouse.up(); await p.context().close();
  // Tabs
  p = await open('Tabs');
  await p.getByRole('tab', { name: 'Members' }).click(); await p.waitForTimeout(120);
  await p.screenshot({ path: `${S}/x-tabs-moving.png`, clip: { x: 0, y: 0, width: 880, height: 120 } });
  await p.waitForTimeout(400);
  const capOk = await p.evaluate(() => { const c = document.querySelector('.dt-tabs__cap').getBoundingClientRect(); const t = document.querySelector('[aria-selected=true]').getBoundingClientRect(); return Math.abs(c.left - t.left) < 0.6 && Math.abs(c.width - t.width) < 0.6; });
  ok('tabs cap lands on the selected tab', capOk);
  await p.keyboard.press('ArrowRight'); await p.waitForTimeout(350);
  ok('tabs arrow key selects next', (await p.getByRole('tab', { name: 'Billing' }).getAttribute('aria-selected')) === 'true' && (await p.getByRole('tabpanel').textContent()).includes('1 April'));
  await p.keyboard.press('Home'); await p.waitForTimeout(100); ok('tabs Home key', (await p.getByRole('tab', { name: 'Overview' }).getAttribute('aria-selected')) === 'true'); await p.context().close();
  // Switch + Checkbox + Field
  p = await open('Switch'); const sw = p.getByRole('switch').first(); await sw.click(); await p.waitForTimeout(300);
  ok('switch toggles', (await sw.getAttribute('aria-checked')) === 'false'); await p.getByText('Email receipts').click(); await p.waitForTimeout(300); ok('switch toggles from its label', (await sw.getAttribute('aria-checked')) === 'true');
  await sw.focus(); await p.keyboard.press('Space'); ok('switch toggles from the keyboard', (await sw.getAttribute('aria-checked')) === 'false'); await p.context().close();
  p = await open('Checkbox'); const cbs = p.getByRole('checkbox');
  ok('checkbox parent starts mixed', (await cbs.first().getAttribute('aria-checked')) === 'mixed'); await cbs.first().click(); await p.waitForTimeout(250);
  ok('checkbox parent checks all', (await cbs.evaluateAll((els) => els.map((e) => e.getAttribute('aria-checked')).join())) === 'true,true,true,true'); await p.screenshot({ path: `${S}/x-checkbox-all.png` }); await p.context().close();
  p = await open('Field'); const inp = p.getByLabel('Billing email');
  ok('field starts invalid with a described message', (await inp.getAttribute('aria-invalid')) === 'true' && !!(await inp.getAttribute('aria-describedby')));
  await inp.fill('ana@northfield.co'); await p.waitForTimeout(250); ok('field clears its error', (await inp.getAttribute('aria-invalid')) === null && (await p.locator('.dt-field__msg').first().textContent()) === 'Receipts go here'); await p.context().close();
  // SlidingNumber
  p = await open('SlidingNumber'); await p.getByRole('button', { name: 'Add 37' }).click(); await p.waitForTimeout(120); await p.screenshot({ path: `${S}/x-number-rolling.png`, clip: { x: 0, y: 0, width: 500, height: 110 } }); await p.waitForTimeout(450);
  ok('number rolls to 1,321', (await p.locator('.dt-num .dt-sr').first().textContent()) === '1,321'); await p.context().close();
  // Toast
  p = await open('Toast'); await p.getByRole('button', { name: 'Send an export' }).click(); await p.getByRole('button', { name: 'Make it fail' }).click(); await p.waitForTimeout(500);
  ok('toasts stack to 3', (await p.locator('.dt-toast').count()) === 3); await p.setViewportSize({ width: 880, height: 420 }); await p.screenshot({ path: `${S}/x-toast-stack.png` });
  await p.locator('.dt-toast__close').first().click(); await p.waitForTimeout(60); await p.screenshot({ path: `${S}/x-toast-leaving.png` }); await p.waitForTimeout(600);
  ok('toast leaves and neighbours settle', (await p.locator('.dt-toast').count()) === 2 && (await p.locator('.dt-toast').first().evaluate((e) => getComputedStyle(e).transform)) === 'none');
  ok('error toast is role=alert and stays', (await p.locator('.dt-toast[role=alert]').count()) === 1); await p.context().close();
  // Stepper
  p = await open('Stepper'); for (let i = 0; i < 3; i++) { await p.locator('.dt-btn--primary').click(); await p.waitForTimeout(200); }
  await p.waitForTimeout(400); ok('stepper reaches done', (await p.locator('.dt-step[data-state=done]').count()) === 4 && (await p.getByRole('progressbar').getAttribute('aria-valuenow')) === '100'); await p.screenshot({ path: `${S}/x-stepper-done.png` });
  await p.locator('button.dt-step').first().click(); await p.waitForTimeout(300); ok('stepper goes back by clicking a step', (await p.locator('.dt-step[aria-current=step]').textContent()).includes('Account')); await p.context().close();
  // Dock + Card pointer
  p = await open('Dock'); const key = p.locator('.dt-dock__key').nth(2); const kb = await key.boundingBox(); await p.mouse.move(kb.x + kb.width / 2, kb.y + 20); await p.waitForTimeout(250);
  const rises = await p.locator('.dt-dock__key').evaluateAll((els) => els.map((e) => e.style.getPropertyValue('--dt-rise'))); ok('dock keys rise near the pointer', rises[2] === '-6.00px' && parseFloat(rises[3]) < 0 && parseFloat(rises[3]) > -6, rises.join(' ')); await p.screenshot({ path: `${S}/x-dock-hover.png` });
  await p.mouse.move(10, 10); await p.waitForTimeout(350); ok('dock settles on leave', (await key.evaluate((e) => e.style.getPropertyValue('--dt-rise'))) === ''); await key.click(); ok('dock selects', (await key.getAttribute('aria-current')) === 'page'); await p.context().close();
  p = await open('Card', 'dark'); const card = p.locator('.dt-card').first(); const cb = await card.boundingBox(); await p.mouse.move(cb.x + cb.width - 20, cb.y + 40); await p.waitForTimeout(350);
  ok('card lifts and leans toward the pointer', (await card.getAttribute('data-hover')) === '' && parseFloat(await card.evaluate((e) => e.style.getPropertyValue('--dt-lean-x'))) > 1.2); await p.screenshot({ path: `${S}/x-card-hover.png` });
  await card.click(); ok('card click counts', (await card.textContent()).includes('Opened 1 time')); await p.context().close();
  // Kinetic
  p = await open('KineticText'); await p.waitForTimeout(7200); ok('swap stops on the last word', (await p.locator('.dt-swap__word[data-pos=here]').textContent()) === 'the next client');
  await p.getByRole('button', { name: 'Play it again' }).click(); await p.waitForTimeout(140); await p.screenshot({ path: `${S}/x-kinetic-mid.png` }); ok('kinetic text is labelled', (await p.locator('h1').getAttribute('aria-label')) === 'Press it. It presses back'); await p.context().close();
  // Flow
  p = await open('Flow'); await p.getByRole('button', { name: 'Run the flow' }).click(); await p.waitForTimeout(1700); await p.screenshot({ path: `${S}/x-flow-mid.png` });
  ok('flow streams while running', (await p.locator('.dt-flow__pulse').evaluateAll((els) => els.filter((e) => Number(e.getAttribute('opacity')) > 0).length)) >= 2);
  await p.waitForTimeout(2800); ok('flow finishes', (await p.locator('.dt-flow__chip[data-on]').count()) === 1 && (await p.locator('.dt-flow').getAttribute('aria-label')).includes('100 percent')); await p.screenshot({ path: `${S}/x-flow-done.png` }); await p.context().close();
  // Reduced motion: nothing runs by itself
  for (const name of ['Loader', 'Badge', 'KineticText', 'Toast', 'Tabs', 'Flow', 'Dock', 'Card']) {
    p = await open(name, 'light', { reducedMotion: 'reduce' }); await p.waitForTimeout(300);
    if (name === 'Flow') { await p.getByRole('button', { name: 'Run the flow' }).click(); await p.waitForTimeout(900); ok('reduced: flow shows no moving dots', (await p.locator('.dt-flow__pulse').evaluateAll((els) => els.every((e) => Number(e.getAttribute('opacity')) === 0)))); }
    if (name === 'Dock') { const k = p.locator('.dt-dock__key').nth(2); const b = await k.boundingBox(); await p.mouse.move(b.x + 30, b.y + 20); await p.waitForTimeout(200); ok('reduced: dock does not track the pointer', (await k.evaluate((e) => e.style.getPropertyValue('--dt-rise'))) === ''); }
    if (name === 'KineticText') { await p.waitForTimeout(2600); ok('reduced: swap sits on its last word', (await p.locator('.dt-swap__word[data-pos=here]').textContent()) === 'the next client'); }
    if (name === 'Tabs') { await p.getByRole('tab', { name: 'Billing' }).click(); await p.waitForTimeout(60); ok('reduced: cap jumps to place', await p.evaluate(() => { const c = document.querySelector('.dt-tabs__cap').getBoundingClientRect(); const t = document.querySelector('[aria-selected=true]').getBoundingClientRect(); return Math.abs(c.left - t.left) < 0.6; })); }
    const running = await p.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length);
    ok(`reduced: ${name} has no running animations`, running === 0, String(running));
    if (name === 'Loader') await p.screenshot({ path: `${S}/x-loader-reduced.png`, clip: { x: 0, y: 0, width: 880, height: 96 } });
    await p.context().close();
  }
  console.log(results.join('\n')); console.log(errs.length ? 'CONSOLE ERRORS:\n' + errs.join('\n') : 'no console errors');
  const failed = results.filter((r) => r.startsWith('FAIL')).length; console.log(failed ? failed + ' FAILED' : 'all interaction checks pass');
  await browser.close();
})();
