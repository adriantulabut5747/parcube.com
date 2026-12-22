// Holds the browser's install offer so the menu can show an Install button.
type Prompt = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

export const install = $state<{ prompt: Prompt | null }>({ prompt: null });

if (typeof window !== 'undefined') {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    install.prompt = e as Prompt;
  });
  window.addEventListener('appinstalled', () => (install.prompt = null));
}

export async function askInstall() {
  const p = install.prompt;
  if (!p) return;
  install.prompt = null;
  try { await p.prompt(); await p.userChoice; } catch { /* dismissed */ }
}
