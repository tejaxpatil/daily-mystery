// Tiny synthesized sound effects (no audio files). Muted state is remembered.
let ctx;
export const isMuted = () => { try { return localStorage.getItem("dm:mute") === "1"; } catch { return false; } };
export const setMuted = (m) => { try { localStorage.setItem("dm:mute", m ? "1" : "0"); } catch { /* ignore */ } };
function tone(freq, at, dur, type = "sine", vol = 0.08) {
  const C = window.AudioContext || window.webkitAudioContext;
  if (!C) return;
  ctx = ctx || new C();
  if (ctx.state === "suspended") ctx.resume();
  const o = ctx.createOscillator(), g = ctx.createGain(), t0 = ctx.currentTime + at;
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(ctx.destination); o.start(t0); o.stop(t0 + dur);
}
const play = (fn) => { if (isMuted()) return; try { fn(); } catch { /* audio unavailable */ } };
export const sfx = {
  stamp: (a) => play(() => {
    if (a === "YES") { tone(523, 0, 0.12, "triangle"); tone(659, 0.09, 0.16, "triangle"); }
    else if (a === "NO") tone(196, 0, 0.18, "square", 0.05);
    else if (a === "SOMETIMES") tone(392, 0, 0.2, "triangle");
    else if (a === "HINT") { tone(784, 0, 0.1); tone(988, 0.08, 0.14); }
    else tone(330, 0, 0.14, "sine", 0.04);
  }),
  win: () => play(() => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.28, "triangle"))),
  lose: () => play(() => [330, 262, 196].forEach((f, i) => tone(f, i * 0.16, 0.3, "sawtooth", 0.05))),
};
