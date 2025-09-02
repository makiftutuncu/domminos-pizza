import {type FC, type JSX} from "react";
import type {Pizza} from "../models/pizza.ts";
import {PizzaItem} from "./PizzaItem.tsx";
import type {BasketState} from "../basket.ts";

type PizzaListProps = {
  pizzas: Pizza[];
  basket: BasketState
  addToBasket: (pizza: Pizza) => void
  removeFromBasket: (pizza: Pizza) => void
}

export const PizzaList: FC<PizzaListProps> = ({pizzas, basket, addToBasket, removeFromBasket}): JSX.Element =>
  <section className="grid grid-cols-3 pt-2 justify-items-center">
    {pizzas.map((pizza) =>
      <PizzaItem key={pizza.id} pizza={pizza} basket={basket} addToBasket={addToBasket} removeFromBasket={removeFromBasket} />
    )}
  </section>

