export type Theme = "light" | "dark";

// Хөтчийн хаягийн мөрний өнгө — index.css-ийн --background-тай таарна.
const themeColor: Record<Theme, string> = {
  light: "#f5eede",
  dark: "#181d25",
};

// Анхны классыг index.html-ийн boot script React-аас өмнө тавьдаг.
export const getTheme = (): Theme =>
  document.documentElement.classList.contains("dark") ? "dark" : "light";

export const setTheme = (theme: Theme) => {
  localStorage.setItem("theme", theme);
  document.documentElement.classList.toggle("dark", theme === "dark");
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", themeColor[theme]);
};
