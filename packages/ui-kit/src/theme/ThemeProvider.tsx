import React, { createContext, useContext } from 'react';

export interface Theme {
  colorPrimary: string;
  colorSecondary: string;
  colorBackground: string;
  colorSurface: string;
  colorText: string;
  colorAccent: string;
}

const defaultTheme: Theme = {
  colorPrimary: '#4f46e5',
  colorSecondary: '#06b6d4',
  colorBackground: '#0f172a',
  colorSurface: '#1e293b',
  colorText: '#f8fafc',
  colorAccent: '#f97316',
};

const ThemeContext = createContext<Theme>(defaultTheme);

export const useTheme = () => useContext(ThemeContext);

export interface ThemeProviderProps {
  theme?: Partial<Theme>;
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  theme,
  children,
}) => {
  const merged = { ...defaultTheme, ...theme };

  return (
    <ThemeContext.Provider value={merged}>
      <div
        className="uikit-theme"
        style={{
          '--uikit-color-primary': merged.colorPrimary,
          '--uikit-color-secondary': merged.colorSecondary,
          '--uikit-color-background': merged.colorBackground,
          '--uikit-color-surface': merged.colorSurface,
          '--uikit-color-text': merged.colorText,
          '--uikit-color-accent': merged.colorAccent,
        } as React.CSSProperties}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
};
