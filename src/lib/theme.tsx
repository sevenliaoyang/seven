"use client";

import { createContext, useCallback, useContext, useMemo, type ReactNode } from "react";

interface ThemeValue {
  toggle: () => void;
}

const ThemeContext = createContext<ThemeValue | null>(null);
export const THEME_STORAGE_KEY = "nexus-theme";

/**
 * Applied before hydration so the stored theme never flashes and no markup
 * depends on client-only state.
 */
export const themeBootstrapScript = `try{if(localStorage.getItem("${THEME_STORAGE_KEY}")==="dark")document.documentElement.classList.add("dark")}catch(e){}`;

export function ThemeProvider({ children }: { children: ReactNode }) {
  const toggle = useCallback(() => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, dark ? "dark" : "light");
    } catch {
      // storage unavailable (private mode) — theme stays for this session only
    }
  }, []);

  const value = useMemo(() => ({ toggle }), [toggle]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}
