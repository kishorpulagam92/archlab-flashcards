'use client';

import { useCallback, useEffect, useState } from 'react';

type Theme = 'light' | 'dark' | 'system';

/**
 * Hook for managing dark/light theme state.
 * Supports system preference detection and manual override.
 * Persists choice to localStorage.
 */
export function useTheme() {
  const [theme, setThemeState] = useState<Theme>('system');
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('dark');

  // Initialize from localStorage + system preference
  useEffect(() => {
    const stored = localStorage.getItem('archlab-theme') as Theme | null;
    const initial = stored ?? 'system';
    setThemeState(initial);

    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const systemTheme = mq.matches ? 'dark' : 'light';
    const resolved = initial === 'system' ? systemTheme : initial;

    setResolvedTheme(resolved);
    applyTheme(resolved);

    // Listen for system preference changes
    const handler = (e: MediaQueryListEvent) => {
      if (theme === 'system') {
        const newTheme = e.matches ? 'dark' : 'light';
        setResolvedTheme(newTheme);
        applyTheme(newTheme);
      }
    };

    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const setTheme = useCallback((newTheme: Theme) => {
    setThemeState(newTheme);
    localStorage.setItem('archlab-theme', newTheme);

    if (newTheme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
      setResolvedTheme(systemTheme);
      applyTheme(systemTheme);
    } else {
      setResolvedTheme(newTheme);
      applyTheme(newTheme);
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  }, [resolvedTheme, setTheme]);

  return { theme, resolvedTheme, setTheme, toggleTheme };
}

/** Apply theme class to <html> element */
function applyTheme(theme: 'light' | 'dark') {
  const root = document.documentElement;
  root.classList.remove('light', 'dark');
  root.classList.add(theme);
}
