export const useSoundEffect = () => {
  const ping = (frequency = 520, duration = 0.08) => {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.value = frequency;
    gain.gain.value = 0.02;
    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start();
    oscillator.stop(ctx.currentTime + duration);
  };

  return {
    success: () => ping(680, 0.12),
    next: () => ping(560, 0.09),
    finish: () => ping(780, 0.16),
  };
};
