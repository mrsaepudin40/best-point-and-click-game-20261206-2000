// The story puzzle chain: oil, then wick from the chest, then one spark.
import { say, tomasLine, EXAMINE, WRONG } from './dialogue.js';
import { sfx } from './audio.js';

export function interact(s, hotspotId) {
  const item = s.selected;
  s.steps++;
  if (item) { useItem(s, item, hotspotId); return; }
  if (hotspotId === 'tomas') {
    say(s, 'OLD TOMAS', tomasLine(s)); s.talked++; sfx.click();
  } else if (hotspotId === 'chest') {
    if (!s.chestOpen) {
      s.chestOpen = true; s.wickHeld = true; sfx.chest();
      say(s, 'PIP', 'The brass key turns. Inside: a dry spare wick, wrapped in oilcloth.');
    } else { say(s, 'PIP', EXAMINE.chest(s)); sfx.click(); }
  } else {
    say(s, 'PIP', EXAMINE.lamp(s)); sfx.click();
  }
}
export function examine(s, hotspotId) {
  say(s, 'PIP', EXAMINE[hotspotId](s)); sfx.click();
}
function useItem(s, item, target) {
  const key = item + ':' + target;
  if (target !== 'lamp') {
    say(s, 'PIP', WRONG[key] || 'That does not belong there.'); sfx.deny(); return;
  }
  if (item === 'oil') {
    if (s.oil) { say(s, 'PIP', 'The reservoir is full. More oil would only drown the flame.'); sfx.deny(); return; }
    s.oil = true; s.selected = null; sfx.pour();
    say(s, 'OLD TOMAS', s.wickHeld
      ? 'You remembered the oil. Your father never did. Now the wick, gently.'
      : 'You remembered the oil. Your father never did. Spare wick sleeps in my sea chest.');
    return;
  }
  if (item === 'wick') {
    if (!s.oil) { say(s, 'OLD TOMAS', 'Oil first, Pip — a dry wick only smokes and sulks.'); sfx.deny(); return; }
    if (s.wickIn) { say(s, 'PIP', 'The new wick already stands in the lamp.'); return; }
    s.wickIn = true; s.wickHeld = false; s.selected = null; sfx.click();
    say(s, 'OLD TOMAS', 'One spark, Pip. Make it count.');
    return;
  }
  if (item === 'flint') {
    if (s.lit) { say(s, 'PIP', 'It already burns. Do not tempt the storm.'); return; }
    burstSparks(s);
    if (!s.oil) { say(s, 'PIP', 'Sparks dance on cold brass. No oil, no flame.'); sfx.spark(); return; }
    if (!s.wickIn) { say(s, 'PIP', 'The spark catches — then dies on the charred stub. It needs the spare wick.'); sfx.spark(); return; }
    s.lit = true; s.selected = null; s.endedAt = s.t;
    sfx.spark(); setTimeout(() => { sfx.lit(); sfx.horn(); }, 220);
    say(s, 'OLD TOMAS', 'There she burns! Kestrel will see that, Pip.');
  }
}
export function burstSparks(s) {
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2, v = 60 + (i % 7) * 22;
    s.sparks.push({ x: 772, y: 300, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 40, life: 0.7 });
  }
}
export function progress(s) {
  return [
    ['OIL', s.oil], ['WICK', s.wickIn], ['SPARK', s.lit]
  ];
}
