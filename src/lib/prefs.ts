/**
 * Preferencias visuales del visitante (guardadas solo en su navegador, sin cookies).
 * El script inline de Base.astro aplica estas mismas claves antes del primer pintado.
 */
export type Theme = 'light' | 'dark' | 'auto';
export type Accent = 'emerald' | 'blue' | 'amber' | 'violet' | 'rose';
export interface Prefs {
  theme: Theme;
  accent: Accent;
  corners: 'soft' | 'sharp';
  lines: 'solid' | 'dashed';
}

export const DEFAULTS: Prefs = { theme: 'auto', accent: 'emerald', corners: 'soft', lines: 'solid' };
export const ACCENTS: Accent[] = ['emerald', 'blue', 'amber', 'violet', 'rose'];
const KEY = 'prefs';
const root = document.documentElement;
const dark = matchMedia('(prefers-color-scheme: dark)');

export function read(): Prefs {
  try {
    return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') };
  } catch {
    return { ...DEFAULTS };
  }
}

export function apply(p: Prefs) {
  root.dataset.theme = p.theme === 'auto' ? (dark.matches ? 'dark' : 'light') : p.theme;
  root.dataset.themePref = p.theme;
  root.dataset.accent = p.accent;
  root.dataset.corners = p.corners;
  root.dataset.lines = p.lines;
}

export function update(patch: Partial<Prefs>) {
  const next = { ...read(), ...patch };
  localStorage.setItem(KEY, JSON.stringify(next));
  apply(next);
  document.dispatchEvent(new CustomEvent('prefs-change', { detail: next }));
  return next;
}

export function reset() {
  localStorage.removeItem(KEY);
  apply(DEFAULTS);
  document.dispatchEvent(new CustomEvent('prefs-change', { detail: DEFAULTS }));
}

// En modo "auto", seguir los cambios del sistema en vivo
dark.addEventListener('change', () => {
  if (read().theme === 'auto') apply(read());
});
