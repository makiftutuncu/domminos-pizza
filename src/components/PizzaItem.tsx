import type {FC, JSX} from "react";
import {formatMoney} from "../money.ts";
import {type BasketState} from "../basket.ts";
import {Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle} from "./ui/card.tsx";
import {NavLink} from "react-router";
import {PizzaCount} from "./PizzaCount.tsx";
import type {Pizza} from "@/gql/graphql.ts";

type PizzaProps = {
  pizza: Pizza
  basket: BasketState
  addToBasket: (pizza: Pizza) => void
  removeFromBasket: (pizza: Pizza) => void
}

export const PizzaItem: FC<PizzaProps> = ({pizza, basket, addToBasket, removeFromBasket}): JSX.Element =>
  <Card className="w-xs">
    <CardHeader>
      <CardTitle className="text-lg font-semibold text-gray-800 dark:text-gray-100">
        <NavLink to={`/pizzas/${pizza.id}`}>
          {pizza.name}
        </NavLink>
      </CardTitle>
      <CardDescription className="font-bold text-green-800 dark:text-green-300">
        <NavLink to={`/pizzas/${pizza.id}`}>
          {formatMoney(pizza.price)}
        </NavLink>
      </CardDescription>
      <CardAction>
        <PizzaCount basket={basket} pizza={pizza} addToBasket={addToBasket} removeFromBasket={removeFromBasket} />
      </CardAction>
    </CardHeader>
    <CardContent>
      <NavLink to={`/pizzas/${pizza.id}`}>
        <img src={pizza.pictureUrl} alt={`picture of ${pizza.name}`} className="h-40 w-full rounded-md object-cover"/>
        <p className="mt-2 text-gray-600 dark:text-gray-300">{pizza.description}</p>
      </NavLink>
    </CardContent>
  </Card>
