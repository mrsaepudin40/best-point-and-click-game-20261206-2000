// Lantern of the Last Tide — click-to-walk point and click adventure.
// Pip walks to what you click, then acts. Tomas remembers every step.
import { W, H, freshState, clamp } from './config.js';
import { render } from './render.js';
import { hotspotAt } from './cursor.js';
import { SLOT, hasItem } from './inventory.js';
import { ITEMS } from './config.js';
import { interact, examine } from './puzzles.js';
import { say, tomasLine } from './dialogue.js';
import { wakeAudio, sfx } from './audio.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
let s = freshState();
const params = new URLSearchParams(location.search);
stageShot(s, params.get('shot'));

function toGame(e) {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height };
}
function itemAt(x, y) {
  for (let i = 0; i < ITEMS.length; i++) {
    const b = SLOT(i);
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) return ITEMS[i].id;
  }
  return null;
}
function walkTo(x, pending) {
  s.pip.tx = clamp(x, 120, 1160);
  s.pip.dir = s.pip.tx >= s.pip.x ? 1 : -1;
  s.pip.walking = Math.abs(s.pip.tx - s.pip.x) > 6;
  s.pip.pending = pending;
  if (!s.pip.walking && pending) { s.pip.pending = null; pending(); }
}
export function clickAt(x, y) {
  wakeAudio();
  if (s.mode === 'title') {
    s.mode = 'play'; sfx.click();
    say(s, 'OLD TOMAS', "The lamp's cold, Pip. No light, no Kestrel.");
    return;
  }
  if (s.lit && y < 638) { restart(); return; }
  const item = itemAt(x, y);
  if (item) {
    if (!hasItem(s, item)) {
      say(s, 'PIP', 'The spare wick is still in the locked sea chest.'); sfx.deny(); return;
    }
    s.selected = s.selected === item ? null : item; sfx.click();
    if (s.selected) say(s, 'PIP', ITEMS.find(i => i.id === item).name + ' in hand. Now click where it belongs.');
    return;
  }
  const h = hotspotAt(s, x, y);
  if (h) { walkTo(h.walkX, () => interact(s, h.id)); return; }
  if (y > 90 && y < 638) { s.selected = null; walkTo(x, null); }
}
canvas.addEventListener('pointermove', e => {
  const p = toGame(e); s.mouse.x = p.x; s.mouse.y = p.y;
  const h = hotspotAt(s, p.x, p.y);
  s.mouse.hover = h ? h.id : null;
  s.mouse.hoverItem = itemAt(p.x, p.y);
});
canvas.addEventListener('pointerdown', e => { const p = toGame(e); clickAt(p.x, p.y); });
function restart() {
  const keepFrozen = s.frozen;
  s = freshState(); s.mode = 'play'; s.frozen = keepFrozen;
  say(s, 'OLD TOMAS', "The lamp's cold, Pip. No light, no Kestrel.");
}
window.addEventListener('keydown', e => {
  wakeAudio();
  if (e.key === 'r' || e.key === 'R') restart();
  else if (e.key === ' ') {
    e.preventDefault();
    if (s.mode === 'title') clickAt(640, 400);
    else say(s, 'OLD TOMAS', tomasLine(s));
  } else if (e.key === 'e' || e.key === 'E') {
    if (s.mouse.hover) examine(s, s.mouse.hover);
  } else if (e.key === 'Escape') s.selected = null;
});
let last = performance.now(), stepAcc = 0;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (!s.frozen) {
    s.t += dt;
    const p = s.pip;
    if (p.walking) {
      const dx = p.tx - p.x, move = Math.sign(dx) * Math.min(Math.abs(dx), 340 * dt);
      p.x += move; p.phase += dt * 11; p.dir = dx >= 0 ? 1 : -1;
      stepAcc += dt; if (stepAcc > 0.28) { stepAcc = 0; sfx.step(); }
      if (Math.abs(p.tx - p.x) <= 4) {
        p.walking = false;
        if (p.pending) { const fn = p.pending; p.pending = null; fn(); }
      }
    }
  }
  render(ctx, s, s.frozen ? 0 : dt);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
// Small handle for automated play-testing in a headless browser.
window.__lantern = { state: () => s, clickAt, restart };
