// Inventory strip: oil can, flint striker, and the spare wick once earned.
import { ITEMS, PAL } from './config.js';
import { rr } from './scene.js';

export const SLOT = i => ({ x: 196 + i * 168, y: 720, w: 152, h: 70 });
export function hasItem(s, id) {
  if (id === 'wick') return s.wickHeld;
  return true;
}
export function drawItemIcon(c, id, x, y, scale) {
  c.save(); c.translate(x, y); c.scale(scale, scale);
  if (id === 'oil') {
    c.fillStyle = '#b84a3a'; rr(c, -20, -8, 40, 34, 7); c.fill();
    c.fillStyle = '#8a3226'; rr(c, -20, -8, 40, 10, 5); c.fill();
    c.strokeStyle = '#d9a05a'; c.lineWidth = 6;
    c.beginPath(); c.moveTo(14, -6); c.lineTo(34, -30); c.stroke();
    c.beginPath(); c.arc(-24, 8, 12, Math.PI / 2, Math.PI * 1.5); c.stroke();
    c.fillStyle = '#ffd98a'; c.beginPath(); c.arc(36, -24, 5, 0, 7); c.fill();
    c.fillStyle = PAL.cream; c.font = 'bold 13px Georgia'; c.textAlign = 'center'; c.fillText('OIL', 0, 16);
  } else if (id === 'flint') {
    c.fillStyle = '#4a5568';
    c.beginPath(); c.moveTo(-26, 18); c.lineTo(-14, -16); c.lineTo(8, -24); c.lineTo(26, -2); c.lineTo(16, 20); c.fill();
    c.fillStyle = '#6b7a90';
    c.beginPath(); c.moveTo(-14, -16); c.lineTo(8, -24); c.lineTo(4, 2); c.lineTo(-16, 8); c.fill();
    c.strokeStyle = '#c98f3d'; c.lineWidth = 6;
    c.beginPath(); c.moveTo(18, 22); c.quadraticCurveTo(38, 2, 26, -22); c.stroke();
    c.fillStyle = '#ffd166';
    [[34, -28], [42, -14], [28, -38]].forEach(([sx, sy]) => {
      c.beginPath(); c.moveTo(sx, sy - 8); c.lineTo(sx + 4, sy); c.lineTo(sx, sy + 8); c.lineTo(sx - 4, sy); c.fill();
    });
  } else {
    c.strokeStyle = '#f2ead8'; c.lineWidth = 13; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-28, 16); c.quadraticCurveTo(-6, -26, 14, -8); c.quadraticCurveTo(28, 4, 30, 18); c.stroke();
    c.strokeStyle = '#cbbd9d'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(-28, 10); c.quadraticCurveTo(-4, -20, 16, -4); c.stroke();
    c.fillStyle = '#8a6420'; rr(c, -34, 12, 18, 12, 4); c.fill();
  }
  c.restore();
}
export function drawInventory(c, s) {
  const g = c.createLinearGradient(0, 712, 0, 800);
  g.addColorStop(0, '#24344c'); g.addColorStop(1, '#141f31');
  c.fillStyle = g; c.fillRect(0, 712, 1280, 88);
  c.fillStyle = PAL.gold; c.fillRect(0, 712, 1280, 3);
  c.fillStyle = PAL.cream; c.font = 'bold 17px Georgia'; c.textAlign = 'left';
  c.fillText('INVENTORY', 26, 744);
  c.fillStyle = PAL.muted; c.font = '14px Georgia';
  c.fillText('click an object,', 26, 766); c.fillText('then a hotspot', 26, 784);
  ITEMS.forEach((item, i) => {
    const b = SLOT(i), held = hasItem(s, item.id), sel = s.selected === item.id;
    const hov = s.mouse.hoverItem === item.id;
    c.fillStyle = sel ? '#5a4420' : hov && held ? '#31455f' : '#1d2c42';
    rr(c, b.x, b.y, b.w, b.h, 12); c.fill();
    c.strokeStyle = sel ? PAL.gold : held ? '#7d93ad' : '#43536a';
    c.lineWidth = sel ? 4 : 2; rr(c, b.x, b.y, b.w, b.h, 12); c.stroke();
    if (held) {
      drawItemIcon(c, item.id, b.x + 42, b.y + 36, 0.92);
      c.fillStyle = PAL.cream; c.font = 'bold 16px Georgia'; c.textAlign = 'left';
      const words = item.name.split(' ');
      words.forEach((w, j) => c.fillText(w, b.x + 78, b.y + 32 + j * 19));
      if (sel) { c.fillStyle = PAL.gold; c.font = 'bold 12px Georgia'; c.fillText('SELECTED', b.x + 78, b.y + 64); }
    } else if (s.wickIn) {
      drawItemIcon(c, 'wick', b.x + 42, b.y + 36, 0.92);
      c.fillStyle = '#c9f0b8'; c.font = 'bold 15px Georgia'; c.textAlign = 'left';
      c.fillText('Wick', b.x + 78, b.y + 30); c.fillText('in lamp ✓', b.x + 78, b.y + 50);
    } else {
      c.fillStyle = '#66788e'; c.font = 'bold 15px Georgia'; c.textAlign = 'center';
      c.fillText('? ? ?', b.x + b.w / 2, b.y + 32);
      c.font = '13px Georgia'; c.fillText('spare wick —', b.x + b.w / 2, b.y + 52);
      c.fillText('in the sea chest', b.x + b.w / 2, b.y + 68);
    }
  });
  // right-hand status: key in pocket + selected hint / next step
  c.fillStyle = PAL.cream; c.font = 'bold 15px Georgia'; c.textAlign = 'left';
  c.fillText('🗝 brass key — in your pocket', 724, 740);
  c.fillStyle = PAL.muted; c.font = '15px Georgia';
  const sel = ITEMS.find(i => i.id === s.selected);
  c.fillText(sel ? sel.name + ': ' + sel.hint : nextHint(s), 724, 766);
  c.fillStyle = '#8fa3ba'; c.font = '13px Georgia';
  c.fillText('E examine · Space continue · R restart', 724, 788);
}
export function nextHint(s) {
  if (s.lit) return 'The lamp is lit. Kestrel is safe.';
  if (s.wickIn) return 'Next: flint striker → brass lamp.';
  if (s.oil && s.wickHeld) return 'Next: spare wick → brass lamp.';
  if (s.oil) return 'Next: open the locked sea chest.';
  return 'Next: oil can → cold brass lamp.';
}
