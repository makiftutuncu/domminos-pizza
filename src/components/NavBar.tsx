import {type FC, type JSX} from "react";
import {Basket} from "./Basket.tsx";
import {type BasketState} from "../basket.ts";
import type {Theme} from "../theme.ts";
import {Button} from "./Button.tsx";

type NavBarProps = {
  basket: BasketState
  emptyBasket: () => void
  theme: Theme,
  setTheme: (newTheme: Theme) => void
}

export const NavBar: FC<NavBarProps> = ({ basket, emptyBasket, theme, setTheme }): JSX.Element => {
  const themeIcon = () => {
    switch (theme) {
      case "light": return "☀";
      case "dark": return "🌙";
    }
  }

  const toggleTheme = (): void => {
    switch (theme) {
      case "light":
        setTheme("dark");
        break;
      case "dark":
        setTheme("light");
        break;
    }
  }

  return <nav className="flex items-center gap-4 bg-white p-4 shadow-md  dark:bg-gray-800">
    <a className="text-2xl bold ml-0 mr-auto" href="/">DOMmino's 🍕</a>
    <div className="ml-auto mr-0">
      <Basket basket={basket} emptyBasket={emptyBasket}/>
    </div>
    <Button onClick={toggleTheme}>
      {themeIcon()}
    </Button>
  </nav>
}
