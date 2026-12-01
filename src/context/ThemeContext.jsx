import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [themePreference, setThemePreferenceState] = useState(() => {
    try {
      const saved = localStorage.getItem('bharatverse_theme');
      if (saved === 'light' || saved === 'dark' || saved === 'system') {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'dark'; // BharatVerse default heritage dark navy
  });

  // Calculate resolved active theme ('dark' | 'light')
  const getResolvedTheme = (pref) => {
    if (pref === 'system' && typeof window !== 'undefined') {
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
    }
    return pref === 'light' ? 'light' : 'dark';
  };

  const [effectiveTheme, setEffectiveTheme] = useState(() => getResolvedTheme(themePreference));

  const applyThemeToDOM = (resolvedTheme) => {
    const root = document.documentElement;
    const body = document.body;

    root.setAttribute('data-theme', resolvedTheme);
    if (body) {
      body.setAttribute('data-theme', resolvedTheme);
    }

    if (resolvedTheme === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
      if (body) {
        body.classList.remove('dark');
        body.classList.add('light');
      }
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
      if (body) {
        body.classList.remove('light');
        body.classList.add('dark');
      }
    }
  };

  // Listen to system theme changes when preference is 'system'
  useEffect(() => {
    const resolved = getResolvedTheme(themePreference);
    setEffectiveTheme(resolved);
    applyThemeToDOM(resolved);

    try {
      localStorage.setItem('bharatverse_theme', themePreference);
    } catch {
      // ignore
    }

    if (themePreference === 'system' && typeof window !== 'undefined') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleChange = () => {
        const updated = mediaQuery.matches ? 'dark' : 'light';
        setEffectiveTheme(updated);
        applyThemeToDOM(updated);
      };
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
  }, [themePreference]);

  const toggleTheme = () => {
    setThemePreferenceState((prev) => (getResolvedTheme(prev) === 'dark' ? 'light' : 'dark'));
  };

  const setTheme = (newTheme) => {
    if (newTheme === 'dark' || newTheme === 'light' || newTheme === 'system') {
      setThemePreferenceState(newTheme);
    }
  };

  const value = {
    theme: effectiveTheme,
    themePreference,
    setThemePreference: setTheme,
    setTheme,
    toggleTheme,
    isDark: effectiveTheme === 'dark',
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export default ThemeContext;
