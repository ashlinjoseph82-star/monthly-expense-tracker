import { useEffect, useState } from "react";

type Theme = "dark" | "light";

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const stored = localStorage.getItem("theme") as Theme | null;
    return stored ?? "dark"; // default stays dark (your current behavior)
  });

  useEffect(() => {
    const root = document.documentElement;

    // ✅ This stays EXACTLY how your app works
    root.setAttribute("data-theme", theme);

    localStorage.setItem("theme", theme);
  }, [theme]);

  return {
    theme,
    toggleTheme: () =>
      setTheme((t) => (t === "dark" ? "light" : "dark")),
  };
}
