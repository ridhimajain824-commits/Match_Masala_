import { useEffect, useState } from "react";
import { THEME_KEY, readSavedTheme } from "../utils/storage.js";

// Dark / light mode.
// The original site set <html data-theme="dark|light"> and saved the choice in localStorage.
// Only some pages had the toggle (home, explore, quiz, profile), so `enabled` lets a page opt in.
// Pages without the toggle remove the attribute, exactly as the original login/signup pages had no theme.
export default function useTheme(enabled) {
  const [theme, setTheme] = useState(readSavedTheme);

  useEffect(() => {
    if (enabled) {
      document.documentElement.dataset.theme = theme;
    } else {
      delete document.documentElement.dataset.theme;
    }
  }, [enabled, theme]);

  // Flip between light and dark, and remember the choice
  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    localStorage.setItem(THEME_KEY, nextTheme);
    setTheme(nextTheme);
  }

  return { theme, toggleTheme };
}
