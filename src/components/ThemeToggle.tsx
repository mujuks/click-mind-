import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

function getStoredTheme(): Theme | null {
  if (typeof window === 'undefined') return null;
  const stored = window.localStorage.getItem('theme');
  return stored === 'light' || stored === 'dark' ? stored : null;
}

function getPreferredTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle('dark', theme === 'dark');
  root.style.colorScheme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#0b1220' : '#f5f5f7');
}

export function ThemeToggle({ className = '' }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof document === 'undefined') return 'light';
    return document.documentElement.classList.contains('dark') ? 'dark' : (getStoredTheme() ?? getPreferredTheme());
  });

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      if (!getStoredTheme()) setTheme(media.matches ? 'dark' : 'light');
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const isDark = theme === 'dark';

  const toggle = () => {
    const next: Theme = isDark ? 'light' : 'dark';
    setTheme(next);
    window.localStorage.setItem('theme', next);
    applyTheme(next);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={toggle}
      className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-black/10 bg-white/80 px-2 text-[10px] font-semibold text-[#6e6e73] shadow-sm backdrop-blur transition hover:bg-white dark:border-white/15 dark:bg-white/10 dark:text-[#cfd8e3] ${className}`}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <Sun size={12} aria-hidden className={isDark ? 'opacity-45' : 'text-amber'} />
      <span
        aria-hidden
        className={`relative h-5 w-9 rounded-full border transition-colors duration-300 ${isDark ? 'border-[#7bb7e6]/40 bg-[#1f6fb8]' : 'border-black/10 bg-[#d9d9de]'}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-white shadow-md transition-transform duration-300 ${isDark ? 'translate-x-4' : 'translate-x-0'}`}
        />
      </span>
      <Moon size={12} aria-hidden className={isDark ? 'text-[#a9d4f5]' : 'opacity-45'} />
      <span className="sr-only">{isDark ? 'Dark mode' : 'Light mode'}</span>
    </button>
  );
}
