import React, { createContext, useContext, useState, useMemo, useCallback, useEffect } from 'react';
import { ThemeProvider as MuiThemeProvider, CssBaseline } from '@mui/material';
import { createAppTheme } from '../styles/theme';

const ThemeContext = createContext(null);

export const ThemeProvider = ({ children }) => {
  const [mode, setMode] = useState(() => {
    const saved = localStorage.getItem('gsforma-theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  useEffect(() => {
    localStorage.setItem('gsforma-theme', mode);
    document.documentElement.setAttribute('data-theme', mode);
  }, [mode]);

  /* Trigger a short transition class so MUI elements animate on theme switch */
  const applyWithTransition = useCallback((cb) => {
    document.documentElement.classList.add('theme-switching');
    cb();
    const t = setTimeout(() => document.documentElement.classList.remove('theme-switching'), 400);
    return () => clearTimeout(t);
  }, []);

  const toggleTheme = useCallback(() => {
    applyWithTransition(() => setMode((prev) => (prev === 'light' ? 'dark' : 'light')));
  }, [applyWithTransition]);

  const setTheme = useCallback((newMode) => {
    applyWithTransition(() => setMode(newMode));
  }, [applyWithTransition]);

  const theme = useMemo(() => createAppTheme(mode), [mode]);

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme, setTheme }}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
};

export const useThemeMode = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useThemeMode must be used within ThemeProvider');
  return ctx;
};
