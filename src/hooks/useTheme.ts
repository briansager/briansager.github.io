import { useCallback, useEffect, useState } from 'react';

export type Theme = 'dark' | 'light';

export function useTheme() {
  const [scrollTheme, setScrollTheme] = useState<Theme>('light');
  const [manualTheme, setManualTheme] = useState<Theme | null>(null);

  const theme: Theme = manualTheme ?? scrollTheme;

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setManualTheme((prev) => {
      const current = prev ?? scrollTheme;
      return current === 'dark' ? 'light' : 'dark';
    });
  }, [scrollTheme]);

  return {
    theme,
    isAutoTheme: manualTheme === null,
    setScrollTheme,
    toggleTheme,
  };
}
