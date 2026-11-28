import { useCallback, useState } from 'react';

export const THEMES = [
  { id: 'sinutre', label: 'Verde', swatch: '#1f9d62' },
  { id: 'ocean', label: 'Oceano', swatch: '#2563eb' },
  { id: 'sunset', label: 'Pôr do sol', swatch: '#ea580c' },
  { id: 'dark', label: 'Escuro', swatch: '#1f2937' },
] as const;

export type ThemeId = (typeof THEMES)[number]['id'];

const THEME_KEY = 'sinutre.theme';
const DEFAULT_THEME: ThemeId = 'sinutre';

function isTheme(value: string | null): value is ThemeId {
  return THEMES.some((t) => t.id === value);
}

export function readStoredTheme(): ThemeId {
  try {
    const stored = localStorage.getItem(THEME_KEY);
    return isTheme(stored) ? stored : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

export function applyTheme(theme: ThemeId) {
  document.documentElement.setAttribute('data-theme', theme);
}

export function useTheme() {
  const [theme, setThemeState] = useState<ThemeId>(readStoredTheme);

  const setTheme = useCallback((next: ThemeId) => {
    setThemeState(next);
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* armazenamento indisponível: o tema vale só nesta sessão */
    }
  }, []);

  return { theme, setTheme };
}
