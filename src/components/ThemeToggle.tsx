'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

const THEME_STORAGE_KEY = 'keval_theme';

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle('dark', nextDark);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextDark ? 'dark' : 'light');
    } catch {
      // Ignore storage exceptions
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={mounted && isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={mounted && isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-navy-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-700 hover:border-brand-500/60 transition-colors cursor-pointer shrink-0 ${
        compact ? 'h-10 w-10' : 'h-10 w-10 xl:w-auto xl:px-3'
      }`}
    >
      {mounted && isDark ? (
        <>
          <Sun className="h-4 w-4 text-amber-400 shrink-0" />
          {!compact && <span className="hidden xl:inline text-xs font-semibold">Light</span>}
        </>
      ) : (
        <>
          <Moon className="h-4 w-4 text-royal-700 shrink-0" />
          {!compact && <span className="hidden xl:inline text-xs font-semibold">Dark</span>}
        </>
      )}
    </button>
  );
}
