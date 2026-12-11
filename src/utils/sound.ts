let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = 'sine',
  delay = 0,
  volume = 0.14
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const startTime = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, startTime);

  gain.gain.setValueAtTime(0.001, startTime);
  gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

export const soundFX = {
  tap(enabled: boolean): void {
    if (!enabled) return;
    playTone(520, 0.07, 'triangle', 0, 0.1);
  },

  correct(enabled: boolean): void {
    if (!enabled) return;
    playTone(523.25, 0.14, 'sine', 0, 0.15); // C5
    playTone(659.25, 0.14, 'sine', 0.09, 0.15); // E5
    playTone(783.99, 0.22, 'sine', 0.18, 0.18); // G5
  },

  wrong(enabled: boolean): void {
    if (!enabled) return;
    playTone(280, 0.14, 'triangle', 0, 0.12);
    playTone(240, 0.18, 'triangle', 0.1, 0.1);
  },

  levelComplete(enabled: boolean): void {
    if (!enabled) return;
    playTone(523.25, 0.14, 'sine', 0, 0.16); // C5
    playTone(659.25, 0.14, 'sine', 0.1, 0.16); // E5
    playTone(783.99, 0.14, 'sine', 0.2, 0.16); // G5
    playTone(1046.5, 0.35, 'sine', 0.3, 0.2); // C6
  },
};
