// Dialogue: every line the cottage speaks, including Tomas remembering.
export function say(state, speaker, line) {
  state.speaker = speaker; state.line = line;
  const el = document.getElementById('status');
  if (el) el.textContent = speaker + ': ' + line;
}
export function tomasLine(state) {
  if (state.lit) return 'There she burns. Kestrel will see that, Pip. So will your father, wherever he is.';
  if (state.wickIn) return 'One spark, Pip. Make it count.';
  if (state.oil && state.wickHeld) return 'You remembered the oil. Your father never did. Now the wick, gently.';
  if (state.oil) return 'You remembered the oil. Your father never did. Spare wick sleeps in my sea chest.';
  if (state.wickHeld) return 'Good hands. Oil first, though — a dry wick only smokes and sulks.';
  const lines = [
    "The lamp's cold, Pip. No light, no Kestrel.",
    'Storm took the flame at midnight. My knee took the rest of me years ago.',
    'Oil, then wick, then spark. Same order your grandmother taught the tide.',
    'Kestrel rides the dawn tide with winter stores. She steers by that lamp.'
  ];
  return lines[Math.min(state.talked, lines.length - 1)];
}
export const EXAMINE = {
  lamp: s => s.lit ? 'The brass lamp blazes, steady as a held breath.'
    : s.wickIn ? 'Oiled, wicked, waiting. It only wants a spark.'
    : s.oil ? 'Oil gleams in the reservoir. The old wick is charred to a stub.'
    : 'The lamp is cold. It needs oil, then a wick, then a spark.',
  chest: s => s.chestOpen
    ? 'Salt, spare rope, and the smell of every voyage Tomas survived.'
    : 'Locked, but the little brass key has lived in your pocket all winter.',
  tomas: () => 'Old Tomas, keeper for fifty years, lame knee propped toward the hearth.'
};
export const WRONG = {
  'oil:tomas': 'Tomas waves the oil can away. “I am seasoned enough, thank you.”',
  'oil:chest': 'Oiling the chest would only make the lock smug.',
  'flint:tomas': '“Strike that near my beard and the Kestrel gets a second lighthouse.”',
  'flint:chest': 'Sparks on wet oak. The chest remains unimpressed.',
  'wick:tomas': 'Tomas nods at the wick. “In the lamp, Pip. I am not the lamp.”',
  'wick:chest': 'The wick came out of the chest. It does not want to go back.'
};
