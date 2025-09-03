import type {FC, JSX} from "react";
import {PageLayout} from "./PageLayout.tsx";
import type {BasketState} from "../basket.ts";
import type {Theme} from "../theme.ts";
import type {Pizza} from "@/gql/graphql.ts";

type AboutProps = {
  pizzas: Pizza[]
  basket: BasketState;
  emptyBasket: () => void;
  theme: Theme;
  setTheme: (newTheme: Theme) => void;
}

export const About: FC<AboutProps> = ({pizzas, basket, emptyBasket, theme, setTheme}): JSX.Element =>
  <PageLayout pizzas={pizzas} basket={basket} emptyBasket={emptyBasket} theme={theme} setTheme={setTheme}>
    <div className="p-4">
      <h1 className="text-2xl font-semibold">About</h1>
      <p className="mt-4">
        This is a simple pizza ordering app. You can choose from a list of
        pizzas and add them to your order. You can also clear your order.
        The
        app demonstrates the use of React Router, Context API, and
        Tailwind
        CSS.
      </p>
    </div>
  </PageLayout>
