'use client';

import { useEffect } from 'react';
import { useSettings } from '@/contexts/SettingsContext';

export function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const { settings } = useSettings();

  useEffect(() => {
    const root = document.documentElement;

    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings.theme]);

  return <>{children}</>;
}
