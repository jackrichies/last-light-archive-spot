// Procedural WebAudio: brass chime on a find, cracking glass when a lamp dies.
let audio = null;
function ctx() {
  if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)();
  if (audio.state === "suspended") audio.resume();
  return audio;
}
function tone(freq, at, dur, type, gain) {
  const ac = ctx(), osc = ac.createOscillator(), g = ac.createGain();
  osc.type = type; osc.frequency.value = freq;
  g.gain.setValueAtTime(gain, ac.currentTime + at);
  g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + at + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(ac.currentTime + at); osc.stop(ac.currentTime + at + dur);
}
export function playFind(combo) {
  const base = 523 * Math.pow(1.059, Math.min(combo, 10));
  tone(base, 0, 0.35, "sine", 0.16); tone(base * 1.5, 0.07, 0.4, "sine", 0.12);
}
export function playLampDies() {
  tone(190, 0, 0.5, "sawtooth", 0.10); tone(1244, 0, 0.12, "square", 0.05);
  tone(987, 0.06, 0.18, "square", 0.04); tone(73, 0.05, 0.7, "sine", 0.18);
}
export function playHint() { tone(880, 0, 0.3, "triangle", 0.10); tone(1174, 0.1, 0.35, "triangle", 0.08); }
export function playCleared() { [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.5, "sine", 0.14)); }
