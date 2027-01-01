// Spring presets -> CSS linear() easings. Same numbers go to Motion and Reanimated.
const presets = {
  snap: { stiffness: 900, damping: 54, mass: 1 },
  glide: { stiffness: 300, damping: 30, mass: 1 },
  pop: { stiffness: 500, damping: 29, mass: 1 },
};
function simulate({ stiffness: k, damping: c, mass: m }) {
  const dt = 0.0005; let x = 0, v = 0, t = 0; const pts = [[0, 0]]; let settleT = 0, peak = 0;
  while (t < 2) {
    const a = (-k * (x - 1) - c * v) / m; v += a * dt; x += v * dt; t += dt;
    pts.push([t, x]); if (x > peak) peak = x;
    if (Math.abs(x - 1) > 0.005 || Math.abs(v) > 0.05) settleT = t;
  }
  const dur = Math.ceil(settleT * 100) * 10; // ms, rounded up to 10
  const n = 28; const out = [];
  for (let i = 0; i <= n; i++) { const tt = (i / n) * (dur / 1000); const p = pts[Math.min(pts.length - 1, Math.round(tt / dt))]; out.push(i === n ? 1 : +p[1].toFixed(4)); }
  const t90 = pts.find((p) => p[1] >= 0.9)[0];
  return { dur, easing: `linear(${out.join(', ')})`, overshoot: +((peak - 1) * 100).toFixed(1), t90: Math.round(t90 * 1000) };
}
const res = {}; for (const [k, p] of Object.entries(presets)) res[k] = { ...p, ...simulate(p) };
module.exports = res;
if (require.main === module) for (const [k, r] of Object.entries(res)) console.log(k, r.dur + 'ms', 't90=' + r.t90 + 'ms', 'overshoot ' + r.overshoot + '%');
