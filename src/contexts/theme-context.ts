import {createContext} from "react";

export type Theme = "light" | "dark"

export type ThemeContextData = {
  theme: Theme
  setTheme: (theme: Theme) => void
}

export const ThemeContext = createContext<ThemeContextData | undefined>(undefined)
