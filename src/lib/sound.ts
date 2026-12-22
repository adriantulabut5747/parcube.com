// A soft click for each turn, made with WebAudio, plus a short vibration.
import { settings } from './settings.svelte';

let ctx: AudioContext | null = null;
let last = 0;

export function click(strength = 1) {
  const now = performance.now();
  if (now - last < 35) return; // fast sequences would buzz
  last = now;
  if (settings.vibrate && 'vibrate' in navigator) { try { navigator.vibrate(8); } catch { /* ignore */ } }
  if (!settings.sound) return;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === 'suspended') void ctx.resume();
    const t = ctx.currentTime;
    const len = Math.floor(ctx.sampleRate * 0.03);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 4);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1800 + Math.random() * 500;
    bp.Q.value = 1.2;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.22 * strength, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
    src.connect(bp).connect(g).connect(ctx.destination);
    src.start(t);
  } catch { /* audio blocked */ }
}

export function chime() {
  if (!settings.sound) return;
  try {
    ctx ??= new AudioContext();
    const t = ctx.currentTime;
    [660, 990].forEach((f, i) => {
      const o = ctx!.createOscillator();
      const g = ctx!.createGain();
      o.type = 'sine';
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t + i * 0.09);
      g.gain.exponentialRampToValueAtTime(0.12, t + i * 0.09 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + i * 0.09 + 0.4);
      o.connect(g).connect(ctx!.destination);
      o.start(t + i * 0.09);
      o.stop(t + i * 0.09 + 0.45);
    });
  } catch { /* ignore */ }
}
