import {type FC, type JSX} from "react";
import {Basket} from "./Basket.tsx";
import {type BasketState} from "../basket.ts";
import type {Theme} from "../theme.ts";
import {Button} from "./ui/button.tsx";
import type {MenuItem} from "../menu-item.ts";
import {NavLink} from "react-router";
import type {Pizza} from "@/gql/graphql.ts";

type NavBarProps = {
  menu: MenuItem[]
  pizzas: Pizza[]
  basket: BasketState
  emptyBasket: () => void
  theme: Theme,
  setTheme: (newTheme: Theme) => void
}

export const NavBar: FC<NavBarProps> = ({ menu, pizzas, basket, emptyBasket, theme, setTheme }): JSX.Element => {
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
    <NavLink className="text-2xl bold ml-0 mr-auto" to="/">DOMmino's 🍕</NavLink>
    <ul className="flex gap-4">
      {menu.map((item) =>
        <NavLink
          key={item.name}
          to={item.href}
          className={({ isActive }) => isActive ? "text-grey-900 cursor-default border-b-2 border-red-800" : ""}
        >
          {item.name}
        </NavLink>
      )}
    </ul>
    <div className="ml-auto mr-0">
      <Basket pizzas={pizzas} basket={basket} emptyBasket={emptyBasket}/>
    </div>
    <Button variant="secondary" onClick={toggleTheme}>
      {themeIcon()}
    </Button>
  </nav>
}
