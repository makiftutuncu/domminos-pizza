import type {FC, JSX, ReactNode} from "react";
import {type BasketState} from "../basket.ts";
import {type Theme} from "../theme.ts";
import {NavBar} from "./NavBar.tsx";
import {menu} from "../menu-item.ts";
import type {Pizza} from "@/gql/graphql.ts";

type PageLayoutProps = {
  pizzas: Pizza[]
  basket: BasketState;
  emptyBasket: () => void;
  theme: Theme;
  setTheme: (newTheme: Theme) => void;
  children: ReactNode;
}

export const PageLayout: FC<PageLayoutProps> = ({ pizzas, basket, emptyBasket, theme, setTheme, children }): JSX.Element =>
  <main className={`min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100 ${theme}`}>
    <NavBar menu={menu} pizzas={pizzas} basket={basket} emptyBasket={emptyBasket} theme={theme} setTheme={setTheme}  />
    <div className="flex flex-col p-4 gap-4 items-center justify-center">
      {children}
    </div>
  </main>

