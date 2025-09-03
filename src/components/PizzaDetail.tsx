import {type FC, type JSX, useEffect, useState} from "react";
import {PageLayout} from "./PageLayout.tsx";
import {NavLink, useParams} from "react-router";
import {formatMoney} from "../money.ts";
import {PizzaCount} from "./PizzaCount.tsx";
import {Error404} from "./Error404.tsx";
import {Button} from "./ui/button.tsx";
import type {Pizza} from "@/gql/graphql.ts";
import {usePizzas} from "@/hooks.ts";

export const PizzaDetail: FC = (): JSX.Element => {
  const {pizzas} = usePizzas();
  const params = useParams()
  const id = params["id"]
  const [pizza, setPizza] = useState<Pizza>()

  useEffect(() => {
    const pizza = pizzas.find((p) => String(p.id) === id)
    if (!pizza) return
    setPizza(pizza)
  }, [id, pizzas]);

  if (!pizza) {
    return <Error404 error={`Pizza ${id} is not found!`} />
  }

  return <PageLayout>
      <div className="flex flex-col gap-4 mx-16 my-4 items-center">
          <h1 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">
            {pizza.name}
          </h1>
        <div className="flex flex-row gap-4 justify-between items-center">
          <p className="font-bold text-green-800 dark:text-green-300">
            {formatMoney(pizza.price)}
          </p>
          <PizzaCount pizzaId={pizza.id} />
        </div>
        <img src={pizza.pictureUrl} alt={`picture of ${pizza.name}`} className="h-128 w-full rounded-md object-cover"/>
        <p className="mt-2 text-gray-600 dark:text-gray-300">{pizza.description}</p>
        <NavLink to="/">
          <Button variant="outline" className="">See the Pizzas 🍕</Button>
        </NavLink>
      </div>
  </PageLayout>
}
