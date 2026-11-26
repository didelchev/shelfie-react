import { useLayoutEffect } from "react";
import { ThemeContext } from "../hooks/useTheme";
import { usePersistedState } from "../hooks/usePersistedState";

// The inline script in index.html resolves the initial theme before first paint.
const getInitialTheme = () =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";

export const ThemeContextProvider = ({ children }) => {
  const [theme, setTheme] = usePersistedState("theme", getInitialTheme);
  const isDark = theme === "dark";

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => setTheme(isDark ? "light" : "dark");

  return (
    <ThemeContext.Provider value={{ theme, isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
