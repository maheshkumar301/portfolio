import React, { createContext, useContext, useEffect, useState } from 'react';
import { ThemeMode, ThemeName } from '../types/theme';
import { themes } from '../utils/themes';

interface ThemeContextType {
  theme: ThemeName;
  mode: ThemeMode;
  setTheme: (theme: ThemeName) => void;
  toggleMode: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeName>(() => {
    const saved = localStorage.getItem('portfolio-theme');
    return (saved as ThemeName) || 'default-blue';
  });

  const [mode, setModeState] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('portfolio-mode');
    return (saved as ThemeMode) || 'dark';
  });

  useEffect(() => {
    localStorage.setItem('portfolio-theme', theme);
    localStorage.setItem('portfolio-mode', mode);

    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.setAttribute('data-mode', mode);

    const activeTheme = themes[theme][mode];
    
    // Apply CSS variables
    root.style.setProperty('--primary', activeTheme.primary);
    root.style.setProperty('--primary-foreground', activeTheme.primaryForeground);
    root.style.setProperty('--accent', activeTheme.accent);
    root.style.setProperty('--bg-primary', activeTheme.bgPrimary);
    root.style.setProperty('--bg-secondary', activeTheme.bgSecondary);
    root.style.setProperty('--text-primary', activeTheme.textPrimary);
    root.style.setProperty('--text-secondary', activeTheme.textSecondary);
    root.style.setProperty('--border', activeTheme.border);
    root.style.setProperty('--card-bg', activeTheme.cardBg);
    root.style.setProperty('--card-border', activeTheme.cardBorder);
  }, [theme, mode]);

  const setTheme = (newTheme: ThemeName) => setThemeState(newTheme);
  const toggleMode = () => setModeState((prev) => (prev === 'light' ? 'dark' : 'light'));

  return (
    <ThemeContext.Provider value={{ theme, mode, setTheme, toggleMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
