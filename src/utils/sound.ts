import type { SoundType } from '../types/pomodoro';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioCtx) {
      audioCtx = new AudioCtx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playAlertSound(type: SoundType, volume: number): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const clampedVolume = Math.max(0.1, Math.min(1, volume));
  const now = ctx.currentTime;

  if (type === 'bell') {
    // 3 clear bell chimes so it is noticeable even with background music
    [0, 0.52, 1.04].forEach((offset) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(659.25, now + offset); // E5
      gain.gain.setValueAtTime(clampedVolume * 0.75, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.48);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.5);
    });
    return;
  }

  if (type === 'pulse') {
    // 3 crisp digital pulses
    [0, 0.36, 0.72].forEach((offset) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now + offset); // C5
      osc.frequency.exponentialRampToValueAtTime(783.99, now + offset + 0.16); // G5
      gain.gain.setValueAtTime(clampedVolume * 0.75, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.32);
    });
    return;
  }

  // 'double' -> 3 high, distinct alert tones
  [0, 0.34, 0.68].forEach((offset) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, now + offset); // A5
    gain.gain.setValueAtTime(clampedVolume * 0.75, now + offset);
    gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.26);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + offset);
    osc.stop(now + offset + 0.28);
  });
}
