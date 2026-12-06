// Lantern of the Last Tide — shared constants, palette, hotspot and item tables.
export const W = 1280, H = 800;
export const HUD_H = 64, SCENE_BOT = 638, DIALOGUE_BOT = 712;
export const PAL = {
  ink: '#17202e', cream: '#f6e7c8', gold: '#f2b64f', brass: '#c98f3d',
  teal: '#2e6f73', deep: '#12263a', wall: '#3d4a5c', wall2: '#2c394c',
  floor: '#5a3d28', floor2: '#6e4c30', hearth: '#ff8a3c', red: '#b84a3a',
  paper: '#efe0bd', muted: '#b9c4cf', green: '#7fc46a'
};
export const HOTSPOTS = [
  { id: 'tomas', name: 'Old Tomas', verb: 'Talk to', icon: '💬',
    x: 238, y: 292, w: 168, h: 292, walkX: 448, labelX: 322, labelY: 278 },
  { id: 'lamp', name: 'Cold brass lamp', verb: 'Examine', icon: '👁',
    x: 688, y: 168, w: 168, h: 368, walkX: 648, labelX: 772, labelY: 152 },
  { id: 'chest', name: 'Locked sea chest', verb: 'Open', icon: '✋',
    x: 948, y: 452, w: 252, h: 162, walkX: 912, labelX: 1074, labelY: 438 }
];
export const ITEMS = [
  { id: 'oil', name: 'Oil can', hint: 'lamp oil, still warm from the hearth shelf' },
  { id: 'flint', name: 'Flint striker', hint: 'one good spark, if the wick is ready' },
  { id: 'wick', name: 'Spare wick', hint: 'dry cotton wick from the sea chest' }
];
export function freshState() {
  return {
    mode: 'title', t: 0, frozen: false,
    pip: { x: 540, y: 574, tx: 540, dir: 1, walking: false, phase: 0, pending: null },
    mouse: { x: 772, y: 330, hover: null, hoverItem: null },
    selected: null, oil: false, chestOpen: false, wickHeld: false,
    wickIn: false, lit: false, talked: 0, steps: 0, sparks: [],
    speaker: 'OLD TOMAS', line: "The lamp's cold, Pip. No light, no Kestrel.",
    toast: '', toastT: 0, endedAt: 0
  };
}
export function seeded(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, k) => a + (b - a) * k;
