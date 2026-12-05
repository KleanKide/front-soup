import { useEffect, useState } from 'react';


export type Theme = 'light' | 'dark';
const KEY = 'theme';
const query = '(prefers-color-scheme: dark)';

const systemTheme = (): Theme => (window.matchMedia(query).matches ? 'dark' : 'light');

function savedTheme(): Theme | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'light' || v === 'dark' ? v : null;
  } catch {
    return null;
  }
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => savedTheme() ?? systemTheme());
  const [chosen, setChosen] = useState(() => savedTheme() !== null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    if (chosen) return;
    const mq = window.matchMedia(query);
    const onChange = () => setTheme(systemTheme());
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [chosen]);

  function toggle() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    setChosen(true);
    try {
      localStorage.setItem(KEY, next);
    } catch {
    }
  }

  return { theme, toggle };
}
