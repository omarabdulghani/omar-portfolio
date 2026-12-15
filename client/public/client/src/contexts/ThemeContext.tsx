import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark";

const THEME_STORAGE_KEY = "portfolio_theme_choice";

interface ThemeContextType {
  /** The theme the visitor chose (dark by default). */
  theme: Theme;
  /** The theme actually shown: pages that are not light-ready always show dark. */
  effectiveTheme: Theme;
  toggleTheme: () => void;
  /** True while a page that supports light mode is mounted. */
  switchable: boolean;
  setLightReady: (ready: boolean) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: React.ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") return "dark";
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return stored === "light" ? "light" : "dark";
  });
  // Light mode is rolled out page by page. Until a page opts in, it stays dark.
  const [lightReady, setLightReady] = useState(false);
  const effectiveTheme: Theme = lightReady ? theme : "dark";

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", effectiveTheme === "dark");
    root.style.colorScheme = effectiveTheme;
  }, [effectiveTheme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
      return next;
    });
  }, []);

  return (
    <ThemeContext.Provider
      value={{ theme, effectiveTheme, toggleTheme, switchable: lightReady, setLightReady }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}

/** Call in a page component to allow light mode while that page is shown. */
export function useLightModeReady(enabled = true) {
  const { setLightReady } = useTheme();
  useEffect(() => {
    if (!enabled) return;
    setLightReady(true);
    return () => setLightReady(false);
  }, [enabled, setLightReady]);
}
