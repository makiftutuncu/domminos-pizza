import {useState} from "react";

export type Theme = "light" | "dark"

export type UseThemeHook = {
  theme: Theme
  setTheme: (theme: Theme) => void
}

export const useTheme = (): UseThemeHook => {
  const [theme, setTheme] = useState<Theme>('light')

  return {theme, setTheme}
}
