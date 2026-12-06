// Generated WebAudio: rain hush, hearth crackle, clicks, spark and horn. No files.
let ctx = null, master = null;
export function wakeAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0.16; master.connect(ctx.destination);
    rainLoop();
  } catch (e) { ctx = null; }
}
function noiseBuffer(seconds) {
  const buf = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
  const d = buf.getChannelData(0); let last = 0;
  for (let i = 0; i < d.length; i++) { const w = Math.sin(i * 12.9898) * 43758.5453 % 1; last = last * 0.72 + w * 0.28; d[i] = last; }
  return buf;
}
function rainLoop() {
  const src = ctx.createBufferSource(); src.buffer = noiseBuffer(3); src.loop = true;
  const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900;
  const g = ctx.createGain(); g.gain.value = 0.05;
  src.connect(f); f.connect(g); g.connect(master); src.start();
}
function tone(freq, dur, type, vol, slideTo) {
  if (!ctx) return;
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.02);
}
export const sfx = {
  click: () => tone(660, 0.07, 'triangle', 0.25, 440),
  step: () => tone(140, 0.05, 'sine', 0.08, 90),
  pour: () => tone(320, 0.5, 'sine', 0.18, 180),
  chest: () => { tone(180, 0.18, 'square', 0.12, 90); tone(520, 0.12, 'triangle', 0.15); },
  spark: () => { tone(1800, 0.16, 'sawtooth', 0.12, 300); tone(2400, 0.1, 'square', 0.06, 500); },
  lit: () => { tone(392, 0.7, 'triangle', 0.22); tone(587, 0.9, 'triangle', 0.18); },
  horn: () => { tone(98, 1.6, 'sawtooth', 0.16, 92); tone(147, 1.6, 'triangle', 0.12, 138); },
  deny: () => tone(220, 0.16, 'triangle', 0.14, 170)
};
