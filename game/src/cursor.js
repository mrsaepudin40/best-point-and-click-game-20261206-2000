// Cursor that says what answers back, plus hotspot labels and spark particles.
import { HOTSPOTS, ITEMS, PAL } from './config.js';
import { rr } from './scene.js';

export function hotspotAt(s, x, y) {
  return HOTSPOTS.find(h => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) || null;
}
export function verbFor(s, h) {
  if (s.selected) {
    const item = ITEMS.find(i => i.id === s.selected);
    return 'Use ' + item.name.toLowerCase() + ' on ' + h.name.toLowerCase();
  }
  if (h.id === 'lamp' && s.lit) return 'Admire the lit lamp';
  if (h.id === 'chest' && s.chestOpen) return 'Look in the sea chest';
  return h.verb + ' ' + h.name.toLowerCase();
}
export function drawHotspotLabels(c, s) {
  HOTSPOTS.forEach(h => {
    const hov = s.mouse.hover === h.id;
    const pulse = 0.55 + Math.sin(s.t * 3.2) * 0.25;
    c.strokeStyle = hov ? PAL.gold : 'rgba(246,231,200,' + pulse + ')';
    c.lineWidth = hov ? 4 : 2.5;
    c.setLineDash([9, 7]); rr(c, h.x, h.y, h.w, h.h, 14); c.stroke(); c.setLineDash([]);
    const shown = h.id === 'lamp' && s.lit ? 'Brass lamp · lit'
      : h.id === 'chest' && s.chestOpen ? 'Sea chest · open' : h.name;
    const label = h.icon + ' ' + shown.toUpperCase();
    c.font = 'bold 16px Georgia';
    const w = c.measureText(label).width + 30;
    c.fillStyle = hov ? '#6a4a16' : 'rgba(18,28,42,.92)';
    rr(c, h.labelX - w / 2, h.labelY - 17, w, 34, 17); c.fill();
    c.strokeStyle = PAL.gold; c.lineWidth = 2; rr(c, h.labelX - w / 2, h.labelY - 17, w, 34, 17); c.stroke();
    c.fillStyle = PAL.cream; c.textAlign = 'center';
    c.fillText(label, h.labelX, h.labelY + 6);
  });
}
export function drawCursor(c, s) {
  if (s.frozen && !s.mouse.hover) return;
  const { x, y } = s.mouse;
  const h = HOTSPOTS.find(hh => hh.id === s.mouse.hover);
  c.save(); c.translate(x, y);
  c.fillStyle = h ? PAL.gold : PAL.cream;
  c.strokeStyle = '#17202e'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(0, 0); c.lineTo(0, 26); c.lineTo(8, 19); c.lineTo(13, 30);
  c.lineTo(18, 27); c.lineTo(13, 17); c.lineTo(22, 17); c.closePath(); c.fill(); c.stroke();
  c.restore();
  if (h) {
    const text = verbFor(s, h);
    c.font = 'bold 17px Georgia';
    const w = c.measureText(text).width + 28;
    const bx = Math.min(x + 24, 1280 - w - 8), by = Math.max(72, y - 44);
    c.fillStyle = 'rgba(18,28,42,.94)'; rr(c, bx, by, w, 36, 10); c.fill();
    c.strokeStyle = PAL.gold; c.lineWidth = 2; rr(c, bx, by, w, 36, 10); c.stroke();
    c.fillStyle = PAL.cream; c.textAlign = 'left'; c.fillText(text, bx + 14, by + 24);
  }
}
export function drawSparks(c, s, dt) {
  s.sparks = s.sparks.filter(p => p.life > 0);
  c.fillStyle = '#ffd166';
  s.sparks.forEach(p => {
    p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * dt;
    c.globalAlpha = Math.max(0, p.life / 0.7);
    c.beginPath(); c.arc(p.x, p.y, 3.4, 0, 7); c.fill();
  });
  c.globalAlpha = 1;
}
