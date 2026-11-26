import { createContext, useContext } from "react";

export const ThemeContext = createContext({
  theme: "light",
  isDark: false,
  toggleTheme: () => null,
});

export const useTheme = () => {
  return useContext(ThemeContext);
};
