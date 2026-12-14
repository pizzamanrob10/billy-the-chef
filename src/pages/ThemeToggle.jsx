
import { useState, useEffect } from "react";

const STORAGE_KEY = "billy-website-theme";

function loadTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY) === "dark"
      ? "dark"
      : "light";
  } catch {
    return "light";
  }
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(loadTheme);

  useEffect(() => {
    document.documentElement.dataset.billyTheme = theme;

    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Browser storage is unavailable.
    }
  }, [theme]);

  function toggleTheme() {
    setTheme(previous =>
      previous === "light" ? "dark" : "light"
    );
  }

  return (
    <button
      type="button"
      className="billy-theme-toggle"
      aria-pressed={theme === "dark"}
      onClick={toggleTheme}
    >
      {theme === "dark"
        ? "☀️ Light Mode"
        : "🌙 Dark Mode"}
    </button>
  );
}
