let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext {
  if (!audioCtx) audioCtx = new AudioContext();
  return audioCtx;
}

function tone(freq: number, duration: number, type: OscillatorType = "sine", gain = 0.15): void {
  try {
    const ctx = getCtx();
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    g.gain.value = gain;
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start();
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.stop(ctx.currentTime + duration);
  } catch {
    /* audio unavailable */
  }
}

export function playCorrect(): void {
  tone(523, 0.1);
  setTimeout(() => tone(659, 0.15), 80);
  setTimeout(() => tone(784, 0.2), 160);
}

export function playWrong(): void {
  tone(200, 0.3, "sawtooth", 0.1);
}

export function playComplete(): void {
  [523, 659, 784, 1047].forEach((f, i) => {
    setTimeout(() => tone(f, 0.2), i * 120);
  });
}

export function playXp(): void {
  tone(880, 0.08);
  setTimeout(() => tone(1100, 0.1), 60);
}
