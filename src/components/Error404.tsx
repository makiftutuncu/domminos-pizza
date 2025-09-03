import type {FC, JSX, ReactNode} from "react";
import {PageLayout} from "./PageLayout.tsx";
import type {BasketState} from "../basket.ts";
import type {Theme} from "../theme.ts";
import {Button} from "./ui/button.tsx";
import {NavLink} from "react-router";
import type {Pizza} from "@/gql/graphql.ts";

type Error404Props = {
  pizzas: Pizza[]
  basket: BasketState;
  emptyBasket: () => void;
  theme: Theme;
  setTheme: (newTheme: Theme) => void;
  error?: ReactNode
}

export const Error404: FC<Error404Props> = ({pizzas, basket, emptyBasket, theme, setTheme, error}): JSX.Element =>
  <PageLayout pizzas={pizzas} basket={basket} emptyBasket={emptyBasket} theme={theme} setTheme={setTheme}>
    <h1 className="text-2xl font-semibold">Not Found</h1>
    <p>
      {error || "The page you're looking for doesn't exist."}
    </p>
    <NavLink to="/">
      <Button variant="outline" className="">See the Pizzas 🍕</Button>
    </NavLink>
  </PageLayout>
