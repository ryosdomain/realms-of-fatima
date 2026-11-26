"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

type Theme = "light" | "dark" | "system"; // what the user picked
type Resolved = "light" | "dark"; // what is actually showing

type ThemeContextValue = {
  theme: Theme;
  resolvedTheme: Resolved;
  setTheme: (theme: Theme) => void;
  ready: boolean; // false until the saved choice has been read (avoids a wrong icon flashing)
};

const STORAGE_KEY = "theme";

// 1) the "box" that carries the value
const ThemeContext = createContext<ThemeContextValue | null>(null);

// 2) the provider: owns the state and shares it with everything inside
export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("system");
  const [resolvedTheme, setResolvedTheme] = useState<Resolved>("light");
  const [ready, setReady] = useState(false);

  // read the saved choice once, after the page has loaded
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark" || saved === "system") setThemeState(saved);
    } catch {}
    setReady(true);
  }, []);

  // whenever the choice changes (or the computer's own theme changes): work out what to
  // show and put it on <html>. The CSS does the rest.
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const apply = () => {
      const dark = theme === "dark" || (theme === "system" && media.matches);
      const next: Resolved = dark ? "dark" : "light";
      document.documentElement.dataset.theme = next;
      setResolvedTheme(next);
    };

    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [theme]);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {}
  }, []);

  const value = useMemo(
    () => ({ theme, resolvedTheme, setTheme, ready }),
    [theme, resolvedTheme, setTheme, ready]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

// 3) the hook: how any component reads the value
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}