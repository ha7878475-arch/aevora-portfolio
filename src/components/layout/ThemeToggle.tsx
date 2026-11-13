'use client';

import { Laptop, Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

type ThemePreference = 'system' | 'light' | 'dark';

function systemTheme(): 'light' | 'dark' {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(preference: ThemePreference) {
  const resolved = preference === 'system' ? systemTheme() : preference;
  document.documentElement.dataset.theme = resolved;
  document.documentElement.classList.toggle('dark', resolved === 'dark');
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<ThemePreference>('system');

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem('theme');
    } catch {
      stored = null;
    }
    const preference: ThemePreference = stored === 'light' || stored === 'dark' ? stored : 'system';
    setTheme(preference);
    applyTheme(preference);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const applySystemTheme = () => {
      if (theme === 'system') applyTheme('system');
    };
    mediaQuery.addEventListener('change', applySystemTheme);
    return () => mediaQuery.removeEventListener('change', applySystemTheme);
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme: ThemePreference = theme === 'system' ? 'light' : theme === 'light' ? 'dark' : 'system';
    setTheme(nextTheme);
    try {
      if (nextTheme === 'system') localStorage.removeItem('theme');
      else localStorage.setItem('theme', nextTheme);
    } catch {
      // The selected theme remains applied for this page load if storage is unavailable.
    }
    applyTheme(nextTheme);
  };

  const label = theme === 'system' ? 'system' : theme;
  return (
    <button
      type="button"
      aria-label={`Theme: ${label}. Activate to switch theme.`}
      title={`Theme: ${label}`}
      onClick={toggleTheme}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-bg-elevated text-text transition-colors duration-300 hover:border-accent/50 hover:text-accent"
    >
      {theme === 'dark' ? <Moon size={16} aria-hidden="true" /> : theme === 'light' ? <Sun size={16} aria-hidden="true" /> : <Laptop size={16} aria-hidden="true" />}
    </button>
  );
}
