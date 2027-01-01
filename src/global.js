// The claude.ai design system loads one script and reads window.Detent. This is the only file that touches a global.
import * as Detent from './index.js';
window.Detent = Object.assign(window.Detent || {}, Detent);
