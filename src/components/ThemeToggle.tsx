import { Moon, Sun } from "lucide-react";
import { useState } from "react";
import { getTheme, setTheme as applyTheme } from "@/lib/theme";

export const ThemeToggle = () => {
  const [theme, setThemeState] = useState(getTheme);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setThemeState(newTheme);
    applyTheme(newTheme);
  };

  return (
    <button
      onClick={toggleTheme}
      className="ambient-glow p-2 rounded-lg text-muted-foreground hover:text-foreground transition-colors"
      aria-label="Загвар солих"
    >
      {theme === "light" ? (
        <Moon className="h-4 w-4" />
      ) : (
        <Sun className="h-4 w-4" />
      )}
    </button>
  );
};
