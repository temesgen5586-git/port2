'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = mounted ? resolvedTheme === 'dark' : true;
  const toggle = () => {
    const root = document.documentElement;
    root.classList.add('theme-fade');
    setTheme(isDark ? 'light' : 'dark');
    window.setTimeout(() => root.classList.remove('theme-fade'), 350);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className="relative flex h-10 w-[4.5rem] shrink-0 items-center rounded-full border border-line bg-card/70 px-1 transition hover:border-brand"
    >
      <span className={`absolute h-8 w-8 rounded-full bg-brand-gradient shadow-glow transition-transform duration-300 ${isDark ? 'translate-x-[2.1rem]' : 'translate-x-0'}`} aria-hidden="true" />
      <Sun size={16} className={`relative z-10 ml-2 ${isDark ? 'text-muted' : 'text-white'}`} aria-hidden="true" />
      <Moon size={16} className={`relative z-10 ml-auto mr-2 ${isDark ? 'text-white' : 'text-muted'}`} aria-hidden="true" />
    </button>
  );
}
