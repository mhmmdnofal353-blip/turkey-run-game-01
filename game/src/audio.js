// Tiny WebAudio sound effects: gobbles, jumps, corn pops, farmer shouts,
// and little stage/win jingles. No audio files, all synthesized.

export function createAudio() {
  let ctx = null;

  function ensure() {
    if (!ctx) {
      try {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
      } catch {
        ctx = null;
      }
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(freq, dur, type = 'square', vol = 0.12, slideTo = null, delay = 0) {
    const ac = ensure();
    if (!ac) return;
    const t0 = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    gain.gain.setValueAtTime(vol, t0);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    osc.connect(gain).connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  return {
    start() { ensure(); },
    gobble() {
      for (let i = 0; i < 4; i++) tone(320 + i * 40, 0.07, 'sawtooth', 0.07, 180, i * 0.07);
    },
    jump() { tone(280, 0.16, 'square', 0.08, 640); },
    corn() { tone(880, 0.09, 'sine', 0.14, 1320); },
    hurt() { tone(200, 0.22, 'sawtooth', 0.13, 70); },
    shout() { tone(140, 0.14, 'sawtooth', 0.06, 110); },
    stage() {
      tone(523, 0.12, 'triangle', 0.12);
      tone(659, 0.12, 'triangle', 0.12, null, 0.1);
      tone(784, 0.18, 'triangle', 0.12, null, 0.2);
    },
    win() {
      [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.2, 'triangle', 0.13, null, i * 0.12));
      for (let i = 0; i < 4; i++) tone(340 + i * 40, 0.07, 'sawtooth', 0.06, 200, 0.5 + i * 0.07);
    },
    caught() {
      tone(392, 0.25, 'triangle', 0.13);
      tone(330, 0.25, 'triangle', 0.13, null, 0.22);
      tone(262, 0.4, 'triangle', 0.13, null, 0.44);
    },
  };
}
