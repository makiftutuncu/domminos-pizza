import {PizzaList} from "./PizzaList.tsx";
import {type BasketState} from "../basket.ts";
import {PageLayout} from "./PageLayout.tsx";
import {type Theme} from "../theme.ts";
import {type FC, type JSX, Suspense} from "react";
import {usePizzas} from "../pizzas.ts";
import {ErrorBoundary} from "react-error-boundary";
import type {Pizza} from "@/gql/graphql.ts";

type HomeProps = {
  basket: BasketState;
  addToBasket: (pizza: Pizza) => void;
  removeFromBasket: (pizza: Pizza) => void;
  emptyBasket: () => void;
  theme: Theme;
  setTheme: (newTheme: Theme) => void;
}

export const Home: FC<HomeProps> = ({basket, addToBasket, removeFromBasket, emptyBasket, theme, setTheme}): JSX.Element => {
  const pizzas = usePizzas()

  return <PageLayout basket={basket} emptyBasket={emptyBasket} theme={theme} setTheme={setTheme}>
    <ErrorBoundary fallback={<p>Something went wrong</p>}>
      <Suspense fallback={<div>Loading...</div>}>
        <PizzaList pizzas={pizzas} basket={basket} addToBasket={addToBasket} removeFromBasket={removeFromBasket} />
      </Suspense>
    </ErrorBoundary>
  </PageLayout>
}
