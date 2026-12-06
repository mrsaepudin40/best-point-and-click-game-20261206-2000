// Staged screenshot scenes (?shot=cover|title|dialogue|lit), fixed and frozen.
import { say } from './dialogue.js';
export function stageShot(s, name) {
  if (!name) return false;
  s.frozen = true; s.t = 2.4; s.mode = 'play';
  if (name === 'title') { s.mode = 'title'; s.pip.x = 540; }
  if (name === 'cover') {
    s.pip.x = 540; s.mouse = { x: 772, y: 330, hover: 'lamp', hoverItem: null };
    say(s, 'OLD TOMAS', "The lamp's cold, Pip. No light, no Kestrel.");
  }
  if (name === 'dialogue') {
    s.oil = true; s.chestOpen = true; s.wickHeld = true; s.steps = 3; s.pip.x = 486;
    s.mouse = { x: 322, y: 452, hover: 'tomas', hoverItem: null };
    say(s, 'OLD TOMAS', 'You remembered the oil. Your father never did.');
  }
  if (name === 'lit') {
    s.oil = true; s.chestOpen = true; s.wickIn = true; s.lit = true; s.steps = 5; s.pip.x = 620;
    s.mouse = { x: 772, y: 300, hover: 'lamp', hoverItem: null };
    say(s, 'OLD TOMAS', 'There she burns! Kestrel will see that, Pip.');
  }
  return true;
}
