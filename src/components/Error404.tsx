import type {FC, JSX, ReactNode} from "react";
import {PageLayout} from "./PageLayout.tsx";
import type {BasketState} from "../basket.ts";
import type {Theme} from "../theme.ts";
import {Button} from "./ui/button.tsx";
import {NavLink} from "react-router";

type Error404Props = {
  error?: ReactNode
  basket: BasketState;
  emptyBasket: () => void;
  theme: Theme;
  setTheme: (newTheme: Theme) => void;
}

export const Error404: FC<Error404Props> = ({error, basket, emptyBasket, theme, setTheme}): JSX.Element =>
  <PageLayout basket={basket} emptyBasket={emptyBasket} theme={theme} setTheme={setTheme}>
    <h1 className="text-2xl font-semibold">Not Found</h1>
    <p className="mt-4">
      {error || "The page you're looking for doesn't exist."}
    </p>
    <NavLink to="/">
      <Button variant="outline" className="">Go Home 🍕</Button>
    </NavLink>
  </PageLayout>
