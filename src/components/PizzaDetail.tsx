import {type FC, type JSX, Suspense, useEffect, useState} from "react";
import type {BasketState} from "../basket.ts";
import type {Theme} from "../theme.ts";
import {PageLayout} from "./PageLayout.tsx";
import {NavLink, useParams} from "react-router";
import {formatMoney} from "../money.ts";
import {PizzaCount} from "./PizzaCount.tsx";
import {ErrorBoundary} from "react-error-boundary";
import {Error404} from "./Error404.tsx";
import {Button} from "./ui/button.tsx";
import type {Pizza} from "@/gql/graphql.ts";

type PizzaDetailProps = {
  pizzas: Pizza[]
  basket: BasketState;
  addToBasket: (pizza: Pizza) => void;
  removeFromBasket: (pizza: Pizza) => void;
  emptyBasket: () => void;
  theme: Theme;
  setTheme: (newTheme: Theme) => void;
}

export const PizzaDetail: FC<PizzaDetailProps> = ({pizzas, basket, addToBasket, removeFromBasket, emptyBasket, theme, setTheme}): JSX.Element => {
  const params = useParams()
  const id = params["id"]
  const [pizza, setPizza] = useState<Pizza>()

  useEffect(() => {
    const pizza = pizzas.find((p) => String(p.id) === id)
    if (!pizza) return
    setPizza(pizza)
  }, [id, pizzas]);

  if (!pizza) {
    return <Error404
      pizzas={pizzas}
      error={`Pizza ${id} is not found!`}
      basket={basket}
      emptyBasket={emptyBasket}
      theme={theme}
      setTheme={setTheme} />
  }

  return <PageLayout pizzas={pizzas} basket={basket} emptyBasket={emptyBasket} theme={theme} setTheme={setTheme}>
    <ErrorBoundary fallback={<p>Something went wrong</p>}>
      <Suspense fallback={<div>Loading...</div>}>
        <div className="flex flex-col gap-4 mx-16 my-4 items-center">
            <h1 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">
              {pizza.name}
            </h1>
          <div className="flex flex-row gap-4 justify-between items-center">
            <p className="font-bold text-green-800 dark:text-green-300">
              {formatMoney(pizza.price)}
            </p>
            <PizzaCount basket={basket} pizza={pizza} addToBasket={addToBasket} removeFromBasket={removeFromBasket} />
          </div>
          <img src={pizza.pictureUrl} alt={`picture of ${pizza.name}`} className="h-128 w-full rounded-md object-cover"/>
          <p className="mt-2 text-gray-600 dark:text-gray-300">{pizza.description}</p>
          <NavLink to="/">
            <Button variant="outline" className="">See the Pizzas 🍕</Button>
          </NavLink>
        </div>
      </Suspense>
    </ErrorBoundary>
  </PageLayout>
}
