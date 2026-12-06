// The painted cottage: storm window, hearth, shelves, lamp stand and sea chest.
import { PAL, seeded } from './config.js';

function rr(c, x, y, w, h, r) {
  c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r); c.closePath();
}
export { rr };
function grad(c, x, y, w, h, a, b) {
  const g = c.createLinearGradient(x, y, x, y + h); g.addColorStop(0, a); g.addColorStop(1, b);
  c.fillStyle = g; c.fillRect(x, y, w, h);
}

export function drawRoom(c, s) {
  grad(c, 0, 64, 1280, 574, '#46586e', '#2b3a4e');
  // stone wall courses + timber beams
  c.strokeStyle = 'rgba(18,28,42,.35)'; c.lineWidth = 2;
  for (let y = 110; y < 500; y += 46) { c.beginPath(); c.moveTo(0, y); c.lineTo(1280, y); c.stroke(); }
  const rnd = seeded(77);
  c.fillStyle = 'rgba(255,255,255,.05)';
  for (let i = 0; i < 90; i++) c.fillRect(rnd() * 1280, 70 + rnd() * 420, 26 + rnd() * 60, 5);
  c.fillStyle = '#4a3220';
  [0, 420, 860, 1246].forEach(x => c.fillRect(x, 64, 34, 440));
  c.fillRect(0, 64, 1280, 26);
  // floor planks + rug
  grad(c, 0, 500, 1280, 138, PAL.floor2, '#3f2a1a');
  c.strokeStyle = 'rgba(30,18,10,.55)';
  for (let x = -80; x < 1320; x += 92) { c.beginPath(); c.moveTo(x, 638); c.lineTo(x + 46, 500); c.stroke(); }
  c.fillStyle = '#7c3f3a'; rr(c, 400, 578, 470, 48, 10); c.fill();
  c.strokeStyle = '#d9a05a'; c.lineWidth = 3; rr(c, 414, 586, 442, 32, 8); c.stroke();
  c.fillStyle = '#d9a05a';
  for (let x = 448; x < 850; x += 56) { c.beginPath(); c.moveTo(x, 590); c.lineTo(x + 14, 602); c.lineTo(x, 614); c.lineTo(x - 14, 602); c.fill(); }
  drawHearth(c, s); drawShelves(c); drawWindow(c, s); drawLamp(c, s); drawChest(c, s);
  // hanging herbs, coat hook, tide chart — a scene worth re-reading
  c.strokeStyle = '#7fae5f'; c.lineWidth = 3;
  [452, 486, 520].forEach((x, i) => {
    c.beginPath(); c.moveTo(x, 92); c.lineTo(x, 128 + i * 8); c.stroke();
    c.fillStyle = '#5d8a46'; c.beginPath(); c.ellipse(x, 146 + i * 8, 13, 22, 0, 0, 7); c.fill();
  });
  c.fillStyle = PAL.paper; rr(c, 560, 118, 104, 132, 4); c.fill();
  c.fillStyle = '#31556e'; c.font = 'bold 15px Georgia'; c.textAlign = 'center';
  c.fillText('TIDE TABLE', 612, 142);
  c.strokeStyle = '#31556e'; c.lineWidth = 2; c.beginPath();
  for (let x = 0; x <= 84; x += 6) c.lineTo(572 + x, 196 - Math.sin(x / 13) * 26);
  c.stroke(); c.fillStyle = '#31556e'; c.font = '13px Georgia';
  c.fillText('KESTREL · DAWN', 612, 238);
  c.fillStyle = '#20344a'; rr(c, 884, 128, 54, 96, 8); c.fill();
  c.fillStyle = PAL.gold; c.beginPath(); c.arc(911, 122, 9, 0, 7); c.fill();
  c.fillStyle = PAL.cream; c.font = 'bold 12px Georgia'; c.fillText('COAT', 911, 246);
}

function drawHearth(c, s) {
  c.fillStyle = '#5b4a42'; rr(c, 44, 250, 208, 300, 10); c.fill();
  c.fillStyle = '#6e5a50';
  for (let y = 266; y < 540; y += 42) for (let x = 56; x < 240; x += 48) c.fillRect(x + ((y / 42) % 2) * 20, y, 40, 30);
  c.fillStyle = '#241611'; rr(c, 78, 356, 140, 168, 60); c.fill();
  c.fillStyle = '#4a3220'; c.fillRect(34, 236, 228, 22);
  // kettle + mugs on mantel
  c.fillStyle = '#222'; c.beginPath(); c.ellipse(96, 218, 26, 20, 0, 0, 7); c.fill();
  c.fillRect(116, 204, 22, 8);
  ['#b84a3a', '#2e6f73'].forEach((col, i) => { c.fillStyle = col; rr(c, 168 + i * 42, 208, 28, 28, 4); c.fill(); });
  // fire
  const fl = Math.sin(s.t * 7) * 6;
  const g = c.createRadialGradient(148, 470, 8, 148, 470, 150);
  g.addColorStop(0, 'rgba(255,190,90,.85)'); g.addColorStop(1, 'rgba(255,120,40,0)');
  c.fillStyle = g; c.beginPath(); c.arc(148, 470, 150, 0, 7); c.fill();
  [[-34, '#e85d26', 74], [0, '#ff9a3c', 104], [34, '#e85d26', 66], [0, '#ffd166', 58]].forEach(([dx, col, h]) => {
    c.fillStyle = col; c.beginPath();
    c.moveTo(148 + dx - 24, 516); c.quadraticCurveTo(148 + dx + fl, 516 - h, 148 + dx + 24, 516); c.fill();
  });
  c.fillStyle = '#3a2415'; rr(c, 96, 508, 104, 18, 8); c.fill(); rr(c, 110, 492, 84, 16, 8); c.fill();
  c.fillStyle = PAL.cream; c.font = 'bold 13px Georgia'; c.textAlign = 'center';
  c.fillText('HEARTH', 148, 574);
}
function drawShelves(c) {
  c.fillStyle = '#4a3220'; c.fillRect(452, 300, 196, 14); c.fillRect(452, 392, 196, 14);
  const cols = ['#b84a3a', '#2e6f73', '#d9a05a', '#5d8a46', '#31556e', '#8a5aa0'];
  cols.forEach((col, i) => { c.fillStyle = col; rr(c, 464 + i * 30, 256 + (i % 2) * 8, 20, 44 - (i % 2) * 8, 5); c.fill(); });
  cols.forEach((col, i) => { c.fillStyle = col; c.fillRect(466 + i * 30, 348, 22, 44); });
  c.fillStyle = PAL.cream; c.font = 'bold 12px Georgia'; c.textAlign = 'center';
  c.fillText('KEEPER’S SHELF', 550, 428);
}
function drawWindow(c, s) {
  c.fillStyle = '#101f33'; rr(c, 1006, 104, 224, 252, 12); c.fill();
  const g = c.createLinearGradient(0, 104, 0, 356);
  g.addColorStop(0, '#1d3a5c'); g.addColorStop(0.62, '#27506e'); g.addColorStop(1, '#12314a');
  c.fillStyle = g; rr(c, 1018, 116, 200, 228, 8); c.fill();
  // moon, sea, Kestrel silhouette with a answering light when lit
  c.fillStyle = '#f2e3b6'; c.beginPath(); c.arc(1166, 158, 24, 0, 7); c.fill();
  c.fillStyle = '#1d3a5c'; c.beginPath(); c.arc(1154, 150, 21, 0, 7); c.fill();
  c.strokeStyle = 'rgba(190,225,245,.75)'; c.lineWidth = 3;
  for (let i = 0; i < 5; i++) {
    c.beginPath();
    for (let x = 0; x <= 196; x += 8) c.lineTo(1020 + x, 286 + i * 14 + Math.sin(x / 18 + s.t * 2 + i) * 4);
    c.stroke();
  }
  c.fillStyle = '#0a1626';
  c.beginPath(); c.moveTo(1060, 292); c.lineTo(1148, 292); c.lineTo(1132, 308); c.lineTo(1076, 308); c.fill();
  c.fillRect(1098, 238, 6, 54); c.beginPath(); c.moveTo(1104, 240); c.lineTo(1138, 288); c.lineTo(1104, 288); c.fill();
  if (s.lit) { c.fillStyle = '#ffd166'; c.beginPath(); c.arc(1101, 234, 7, 0, 7); c.fill(); }
  c.fillStyle = PAL.cream; c.font = 'bold 13px Georgia'; c.textAlign = 'center';
  c.fillText('KESTREL · OFFSHORE', 1118, 334);
  // rain streaks (seeded, animated by t)
  const rnd = seeded(1234); c.strokeStyle = 'rgba(200,230,250,.55)'; c.lineWidth = 2;
  for (let i = 0; i < 46; i++) {
    const x = 1024 + rnd() * 188, y = 118 + ((rnd() * 220 + s.t * 130) % 220);
    c.beginPath(); c.moveTo(x, y); c.lineTo(x - 5, y + 18); c.stroke();
  }
  c.strokeStyle = '#4a3220'; c.lineWidth = 10; rr(c, 1006, 104, 224, 252, 12); c.stroke();
  c.beginPath(); c.moveTo(1118, 104); c.lineTo(1118, 356); c.moveTo(1006, 230); c.lineTo(1230, 230); c.stroke();
}
export function drawLamp(c, s) {
  const x = 772;
  // stand
  c.fillStyle = '#3a2a1c'; c.fillRect(x - 8, 392, 16, 168);
  c.beginPath(); c.moveTo(x - 58, 584); c.lineTo(x + 58, 584); c.lineTo(x + 22, 556); c.lineTo(x - 22, 556); c.fill();
  c.fillStyle = '#54402a'; rr(c, x - 72, 378, 144, 20, 6); c.fill();
  // glow by stage
  const glowR = s.lit ? 330 : s.wickIn ? 150 : s.oil ? 110 : 64;
  const g = c.createRadialGradient(x, 286, 6, x, 286, glowR);
  g.addColorStop(0, s.lit ? 'rgba(255,214,120,.95)' : 'rgba(255,190,100,.42)');
  g.addColorStop(1, 'rgba(255,170,60,0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, 286, glowR, 0, 7); c.fill();
  if (s.lit) { // beam out the window
    c.fillStyle = 'rgba(255,214,120,.34)';
    c.beginPath(); c.moveTo(x + 30, 262); c.lineTo(1218, 150); c.lineTo(1218, 330); c.lineTo(x + 30, 316); c.fill();
  }
  // brass body, glass chimney, flame
  c.fillStyle = PAL.brass; rr(c, x - 54, 330, 108, 52, 14); c.fill();
  c.fillStyle = '#a8742c'; rr(c, x - 54, 330, 108, 14, 7); c.fill();
  if (s.oil) { c.fillStyle = '#ffd98a'; rr(c, x - 42, 356, 84, 16, 7); c.fill(); }
  c.fillStyle = 'rgba(200,230,245,.34)'; rr(c, x - 38, 196, 76, 140, 34); c.fill();
  c.strokeStyle = 'rgba(230,245,255,.8)'; c.lineWidth = 3; rr(c, x - 38, 196, 76, 140, 34); c.stroke();
  c.fillStyle = '#2b2118'; c.fillRect(x - 5, 300, 10, s.wickIn ? 34 : 16);
  if (s.lit) {
    const fl = Math.sin(s.t * 9) * 5;
    c.fillStyle = '#ff9a3c'; c.beginPath();
    c.moveTo(x - 27, 318); c.quadraticCurveTo(x - 30, 250, x + fl, 208);
    c.quadraticCurveTo(x + 30, 250, x + 27, 318); c.fill();
    c.fillStyle = '#ffe9a8'; c.beginPath();
    c.moveTo(x - 14, 318); c.quadraticCurveTo(x - 14, 272, x + fl, 240);
    c.quadraticCurveTo(x + 14, 272, x + 14, 318); c.fill();
  }
  c.fillStyle = PAL.brass;
  c.beginPath(); c.moveTo(x - 46, 202); c.lineTo(x + 46, 202); c.lineTo(x + 22, 168); c.lineTo(x - 22, 168); c.fill();
  c.strokeStyle = PAL.brass; c.lineWidth = 7;
  c.beginPath(); c.arc(x, 152, 20, Math.PI, 0); c.stroke();
  c.fillStyle = PAL.cream; c.font = 'bold 13px Georgia'; c.textAlign = 'center';
  c.fillText(s.lit ? 'LAMP LIT!' : s.wickIn ? 'READY FOR SPARK' : s.oil ? 'OILED · NEEDS WICK' : 'COLD · NO OIL', x, 612);
}
function drawChest(c, s) {
  const x = 948, y = 470;
  c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(x + 126, 620, 132, 16, 0, 0, 7); c.fill();
  if (s.chestOpen) {
    c.fillStyle = '#6e4c30'; rr(c, x + 6, y - 58, 240, 66, 12); c.fill();
    c.fillStyle = '#efe0bd'; rr(c, x + 34, y - 34, 184, 30, 8); c.fill();
    if (!s.wickHeld && !s.wickIn) { c.fillStyle = '#fff'; rr(c, x + 104, y - 46, 44, 26, 8); c.fill(); }
  }
  grad(c, x, y, 252, 140, '#7a5636', '#54391f');
  c.strokeStyle = 'rgba(35,22,12,.6)'; c.lineWidth = 3;
  [y + 34, y + 70, y + 106].forEach(yy => { c.beginPath(); c.moveTo(x, yy); c.lineTo(x + 252, yy); c.stroke(); });
  c.fillStyle = '#2e2a26';
  [x + 26, x + 206].forEach(xx => c.fillRect(xx, y, 20, 140));
  c.fillStyle = '#8a6420'; c.fillRect(x, y, 252, 10);
  // rope handles + padlock
  c.strokeStyle = '#c9a86a'; c.lineWidth = 6;
  c.beginPath(); c.arc(x + 8, y + 72, 22, Math.PI / 2, Math.PI * 1.5); c.stroke();
  c.beginPath(); c.arc(x + 244, y + 72, 22, -Math.PI / 2, Math.PI / 2); c.stroke();
  if (!s.chestOpen) {
    c.fillStyle = PAL.gold; rr(c, x + 104, y + 42, 44, 48, 8); c.fill();
    c.strokeStyle = '#8a6420'; c.lineWidth = 7;
    c.beginPath(); c.arc(x + 126, y + 42, 17, Math.PI, 0); c.stroke();
    c.fillStyle = '#3a2a10'; c.beginPath(); c.arc(x + 126, y + 62, 7, 0, 7); c.fill(); c.fillRect(x + 123, y + 62, 6, 14);
  }
  c.fillStyle = PAL.cream; c.font = 'bold 13px Georgia'; c.textAlign = 'center';
  c.fillText(s.chestOpen ? 'SEA CHEST · OPEN' : 'SEA CHEST · LOCKED', x + 126, y + 164 > 638 ? 632 : y + 164);
}
