import type {FC, JSX, ReactNode} from "react";
import {type BasketState} from "../basket.ts";
import {type Theme} from "../theme.ts";
import {NavBar} from "./NavBar.tsx";
import {menu} from "../menu-item.ts";

type PageLayoutProps = {
  basket: BasketState;
  emptyBasket: () => void;
  theme: Theme;
  setTheme: (newTheme: Theme) => void;
  children: ReactNode;
}

export const PageLayout: FC<PageLayoutProps> = ({ basket, emptyBasket, theme, setTheme, children }): JSX.Element =>
  <main className={`min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100 ${theme}`}>
    <NavBar menu={menu} basket={basket} emptyBasket={emptyBasket} theme={theme} setTheme={setTheme}  />
    <div className="flex flex-col gap-4 min-h-screen items-center justify-center">
      {children}
    </div>
  </main>

