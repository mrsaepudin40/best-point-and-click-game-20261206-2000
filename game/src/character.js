// Pip the tide-watcher (walk cycle) and Old Tomas (seated silhouette).
import { PAL } from './config.js';
import { rr } from './scene.js';

export function drawPip(c, s) {
  const p = s.pip, bob = p.walking ? Math.abs(Math.sin(p.phase)) * 6 : Math.sin(s.t * 2) * 1.5;
  const x = p.x, y = p.y - bob, d = p.dir;
  c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(x, p.y + 8, 42, 10, 0, 0, 7); c.fill();
  // legs with walk swing
  const swing = p.walking ? Math.sin(p.phase) * 20 : 8;
  c.strokeStyle = '#26344a'; c.lineWidth = 15; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - 8, y - 62); c.lineTo(x - 8 + swing, y - 4); c.stroke();
  c.beginPath(); c.moveTo(x + 10, y - 62); c.lineTo(x + 10 - swing, y - 4); c.stroke();
  c.fillStyle = '#1c1410';
  rr(c, x - 20 + swing, y - 12, 28, 11, 5); c.fill(); rr(c, x - 2 - swing, y - 12, 28, 11, 5); c.fill();
  // yellow oilskin coat — reads by silhouette against the blue room
  c.fillStyle = '#e8a93c';
  c.beginPath(); c.moveTo(x - 30, y - 58); c.lineTo(x - 24, y - 148); c.quadraticCurveTo(x, y - 162, x + 24, y - 148);
  c.lineTo(x + 32, y - 58); c.quadraticCurveTo(x, y - 46, x - 30, y - 58); c.fill();
  c.fillStyle = '#c98a26'; c.fillRect(x - 3, y - 150, 6, 96);
  c.fillStyle = '#7c4a1e'; c.fillRect(x - 27, y - 92, 56, 10);
  // arms
  c.strokeStyle = '#e8a93c'; c.lineWidth = 14;
  const armSwing = p.walking ? Math.sin(p.phase) * 14 : 4;
  c.beginPath(); c.moveTo(x - 24, y - 140); c.lineTo(x - 36, y - 84 + armSwing); c.stroke();
  c.beginPath(); c.moveTo(x + 24, y - 140); c.lineTo(x + 38 * d, y - 86 - armSwing); c.stroke();
  c.fillStyle = '#e8b48c';
  c.beginPath(); c.arc(x - 36, y - 82 + armSwing, 8, 0, 7); c.fill();
  c.beginPath(); c.arc(x + 38 * d, y - 84 - armSwing, 8, 0, 7); c.fill();
  // head, sou'wester hat, scarf
  c.fillStyle = '#b84a3a'; rr(c, x - 18, y - 166, 38, 16, 7); c.fill();
  c.fillStyle = '#e8b48c'; c.beginPath(); c.arc(x + 3 * d, y - 182, 23, 0, 7); c.fill();
  c.fillStyle = '#5a3a22'; c.beginPath(); c.arc(x - 8 * d, y - 190, 17, Math.PI * 0.7, Math.PI * 1.9); c.fill();
  c.fillStyle = '#e8a93c';
  c.beginPath(); c.ellipse(x + 2 * d, y - 200, 36, 10, 0, 0, 7); c.fill();
  rr(c, x - 20, y - 228, 42, 30, 12); c.fill();
  c.fillStyle = '#17202e'; c.beginPath(); c.arc(x + 12 * d, y - 182, 3.4, 0, 7); c.fill();
  c.strokeStyle = '#8a5a3a'; c.lineWidth = 2.4;
  c.beginPath(); c.arc(x + 10 * d, y - 172, 7, 0.2, 2.2); c.stroke();
  // name tag
  c.fillStyle = 'rgba(18,28,42,.88)'; rr(c, x - 52, y - 262, 104, 26, 13); c.fill();
  c.strokeStyle = PAL.gold; c.lineWidth = 2; rr(c, x - 52, y - 262, 104, 26, 13); c.stroke();
  c.fillStyle = PAL.cream; c.font = 'bold 15px Georgia'; c.textAlign = 'center';
  c.fillText('PIP · YOU', x, y - 244);
}

export function drawTomas(c, s) {
  const x = 322, y = 574, breathe = Math.sin(s.t * 1.6) * 2;
  c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(x, y + 8, 78, 12, 0, 0, 7); c.fill();
  // rocking chair
  c.strokeStyle = '#4a3220'; c.lineWidth = 10; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - 58, y - 210); c.lineTo(x - 44, y - 40); c.stroke();
  c.beginPath(); c.moveTo(x + 46, y - 96); c.lineTo(x + 52, y - 6); c.stroke();
  c.beginPath(); c.arc(x, y - 26, 72, 0.25, Math.PI - 0.25); c.stroke();
  c.fillStyle = '#5a3d28'; rr(c, x - 62, y - 108, 128, 18, 6); c.fill();
  // seated body: teal keeper sweater, blanket over lame knee
  c.fillStyle = PAL.teal;
  c.beginPath(); c.moveTo(x - 46, y - 96); c.lineTo(x - 38, y - 212 + breathe);
  c.quadraticCurveTo(x, y - 228 + breathe, x + 40, y - 212 + breathe); c.lineTo(x + 48, y - 96); c.fill();
  c.fillStyle = '#8a4a5a'; rr(c, x - 44, y - 104, 104, 62, 12); c.fill();
  c.strokeStyle = '#d9a05a'; c.lineWidth = 3; rr(c, x - 34, y - 94, 84, 42, 9); c.stroke();
  c.strokeStyle = PAL.teal; c.lineWidth = 15;
  c.beginPath(); c.moveTo(x + 38, y - 196 + breathe); c.lineTo(x + 66, y - 118); c.stroke();
  c.fillStyle = '#d9a878'; c.beginPath(); c.arc(x + 68, y - 114, 9, 0, 7); c.fill();
  // pipe with a curl of smoke
  c.strokeStyle = '#3a2415'; c.lineWidth = 5;
  c.beginPath(); c.moveTo(x + 66, y - 114); c.lineTo(x + 30, y - 196 + breathe); c.stroke();
  c.strokeStyle = 'rgba(230,240,250,.55)'; c.lineWidth = 3;
  c.beginPath();
  for (let i = 0; i <= 10; i++) c.lineTo(x + 66 + Math.sin(i + s.t * 2) * 7, y - 122 - i * 9);
  c.stroke();
  // head, white beard, keeper cap
  c.fillStyle = '#d9a878'; c.beginPath(); c.arc(x + 2, y - 244 + breathe, 27, 0, 7); c.fill();
  c.fillStyle = '#e9e4da';
  c.beginPath(); c.moveTo(x - 24, y - 238 + breathe); c.quadraticCurveTo(x + 2, y - 168 + breathe, x + 28, y - 238 + breathe);
  c.quadraticCurveTo(x + 2, y - 216 + breathe, x - 24, y - 238 + breathe); c.fill();
  c.fillStyle = '#20344a'; rr(c, x - 30, y - 282 + breathe, 62, 24, 10); c.fill();
  c.fillRect(x + 8, y - 262 + breathe, 36, 8);
  c.fillStyle = PAL.gold; c.beginPath(); c.arc(x + 2, y - 270 + breathe, 6, 0, 7); c.fill();
  c.fillStyle = '#17202e'; c.beginPath(); c.arc(x + 14, y - 246 + breathe, 3.4, 0, 7); c.fill();
  c.strokeStyle = '#e9e4da'; c.lineWidth = 5;
  c.beginPath(); c.moveTo(x + 6, y - 256 + breathe); c.lineTo(x + 22, y - 254 + breathe); c.stroke();
}
