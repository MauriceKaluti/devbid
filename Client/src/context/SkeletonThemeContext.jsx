// src/context/SkeletonThemeContext.jsx
import { createContext, useContext, useMemo } from 'react';
import { useTheme } from './ThemeContext'; // assuming you already have this

const SkeletonThemeContext = createContext();

export function SkeletonThemeProvider({ children }) {
  const { darkMode } = useTheme();

  const skeletonColors = useMemo(() => ({
    baseColor: darkMode ? '#374151' : '#e5e7eb',
    highlightColor: darkMode ? '#4b5563' : '#f3f4f6',
  }), [darkMode]);

  return (
    <SkeletonThemeContext.Provider value={skeletonColors}>
      {children}
    </SkeletonThemeContext.Provider>
  );
}

export function useSkeletonTheme() {
  const context = useContext(SkeletonThemeContext);
  if (!context) {
    throw new Error('useSkeletonTheme must be used within a SkeletonThemeProvider');
  }
  return context;
}