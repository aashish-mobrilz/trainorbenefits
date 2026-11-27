import { createContext, useContext, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const ThemeContext = createContext(null);

const VALID_THEMES = ['modern', 'editorial'];
const STORAGE_KEY = 'tbs_prototype_design_v2';

function getThemeFromSearch(search) {
  const params = new URLSearchParams(search);
  const design = params.get('design');
  return VALID_THEMES.includes(design) ? design : null;
}

export function ThemeProvider({ children }) {
  const location = useLocation();
  const navigate = useNavigate();

  const [storedTheme, setStoredTheme] = useState(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return VALID_THEMES.includes(saved) ? saved : 'modern';
  });

  const urlTheme = getThemeFromSearch(location.search);
  const theme = urlTheme || storedTheme;

  const setTheme = (nextTheme) => {
    if (!VALID_THEMES.includes(nextTheme)) return;
    setStoredTheme(nextTheme);
    window.localStorage.setItem(STORAGE_KEY, nextTheme);

    const params = new URLSearchParams(location.search);
    params.set('design', nextTheme);
    navigate(`${location.pathname}?${params.toString()}${location.hash}`, { replace: true });
  };

  const value = {
    theme,
    setTheme,
    isEditorial: theme === 'editorial',
    isModern: theme === 'modern',
  };

  return (
    <ThemeContext.Provider value={value}>
      <div data-theme={theme} className="theme-shell">
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
