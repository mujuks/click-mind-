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
      className={`group relative inline-grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full border border-black/10 bg-[#fff8db] text-[#f59e0b] shadow-[0_5px_18px_-8px_rgba(15,23,42,.45)] backdrop-blur transition-all duration-500 hover:-translate-y-0.5 hover:rotate-3 hover:shadow-[0_8px_22px_-8px_rgba(245,158,11,.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action focus-visible:ring-offset-2 dark:border-white/15 dark:bg-[#17243a] dark:text-[#b9dcff] dark:shadow-[0_6px_20px_-8px_rgba(96,165,250,.7)] dark:hover:shadow-[0_8px_24px_-8px_rgba(96,165,250,.8)] ${className}`}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <span
        aria-hidden
        className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,.95),transparent_38%)] opacity-70 dark:bg-[radial-gradient(circle_at_30%_20%,rgba(147,197,253,.22),transparent_42%)]"
      />
      <Sun
        size={19}
        strokeWidth={1.8}
        aria-hidden
        className={`absolute transition-all duration-500 ease-out ${isDark ? 'rotate-90 scale-50 opacity-0' : 'rotate-0 scale-100 opacity-100'}`}
      />
      <Moon
        size={19}
        strokeWidth={1.8}
        aria-hidden
        className={`absolute transition-all duration-500 ease-out ${isDark ? '-rotate-12 scale-100 opacity-100' : 'rotate-90 scale-50 opacity-0'}`}
      />
      <span className="sr-only">{isDark ? 'Dark mode' : 'Light mode'}</span>
    </button>
  );
}
