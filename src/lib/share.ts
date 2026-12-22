// Draws a share card for a solve and hands it to the system share sheet, or downloads it.
import { settings } from './settings.svelte';

export async function shareTime(opts: { time: string; puzzle: number; ao5?: string; ao12?: string; caption: string }) {
  const W = 1080, H = 1350;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const x = c.getContext('2d')!;
  const light = document.documentElement.dataset.theme === 'light';
  const bg = light ? '#f5f3ee' : '#1d1c1a', ink = light ? '#1d1c1a' : '#f2f0eb', muted = light ? '#6f6b63' : '#9a968e';
  const accent = light ? '#c9622f' : '#e5804e';
  x.fillStyle = bg; x.fillRect(0, 0, W, H);
  const g = x.createRadialGradient(W / 2, H * 0.42, 0, W / 2, H * 0.42, 620);
  g.addColorStop(0, light ? 'rgba(255,255,255,0.9)' : 'rgba(242,240,235,0.07)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  try { await document.fonts.ready; } catch { /* ignore */ }

  // a small cube of the six sticker colours
  const s = 30, ox = 96, oy = 120;
  const cols = settings.colors;
  for (let i = 0; i < 9; i++) {
    x.fillStyle = cols[[0, 2, 1, 4, 0, 5, 3, 2, 1][i]];
    const r = Math.floor(i / 3), k = i % 3;
    x.beginPath();
    x.roundRect(ox + k * (s + 6), oy + r * (s + 6), s, s, 7);
    x.fill();
  }
  x.fillStyle = ink;
  x.font = '500 44px "Inter Tight", system-ui, sans-serif';
  x.fillText('parcube', ox + 3 * (s + 6) + 24, oy + 66);

  x.fillStyle = muted;
  x.font = '400 40px "Inter Tight", system-ui, sans-serif';
  x.fillText(`${opts.puzzle}x${opts.puzzle}`, 96, 520);
  x.fillStyle = ink;
  x.font = '400 250px "JetBrains Mono", ui-monospace, monospace';
  x.fillText(opts.time, 80, 760);
  x.fillStyle = accent;
  x.fillRect(96, 830, 120, 8);

  x.font = '400 40px "Inter Tight", system-ui, sans-serif';
  let y = 960;
  for (const [label, v] of [['Avg of 5', opts.ao5], ['Avg of 12', opts.ao12]] as const) {
    if (!v || v === '-') continue;
    x.fillStyle = muted; x.fillText(label, 96, y);
    x.fillStyle = ink; x.font = '400 56px "JetBrains Mono", monospace'; x.fillText(v, 400, y + 4);
    x.font = '400 40px "Inter Tight", system-ui, sans-serif';
    y += 90;
  }
  x.fillStyle = muted;
  x.font = '400 34px "Inter Tight", system-ui, sans-serif';
  x.fillText('free, no account, works offline', 96, H - 110);

  const blob: Blob = await new Promise((r) => c.toBlob((b) => r(b!), 'image/png'));
  const file = new File([blob], `parcube-${opts.time.replace(/[^0-9]/g, '')}.png`, { type: 'image/png' });
  const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
  if (nav.canShare?.({ files: [file] })) {
    try { await nav.share({ files: [file], text: opts.caption }); return 'shared'; } catch { return 'cancelled'; }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = file.name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  return 'downloaded';
}
