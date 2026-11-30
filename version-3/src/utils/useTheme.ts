import { useCallback, useEffect, useState } from "react";

export type Theme = "light" | "dark";

const readTheme = (): Theme => (document.documentElement.classList.contains("dark") ? "dark" : "light");

/**
 * Light/dark theme. Initial value is applied pre-paint in index.html
 * (saved choice, else system preference). Only an explicit toggle is persisted.
 */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const toggle = useCallback(() => {
    setTheme((t) => {
      const next: Theme = t === "dark" ? "light" : "dark";
      try { localStorage.setItem("theme", next); } catch { /* storage unavailable */ }
      return next;
    });
  }, []);

  return { theme, toggle };
}
