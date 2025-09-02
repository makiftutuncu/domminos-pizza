import type {FC, JSX} from "react";
import type {Pizza} from "../models/pizza.ts";
import {formatMoney} from "../money.ts";
import {Button} from "./Button.tsx";
import {type BasketState} from "../basket.ts";

type PizzaProps = {
  pizza: Pizza
  basket: BasketState
  addToBasket: (pizza: Pizza) => void
  removeFromBasket: (pizza: Pizza) => void
}

export const PizzaItem: FC<PizzaProps> = ({pizza, basket, addToBasket, removeFromBasket}): JSX.Element => {
  const PizzaCount: FC = (): JSX.Element => {
    const count = basket[pizza.id]?.count ?? 0;
    if (count === 0) {
      return <Button onClick={() => addToBasket(pizza)}>+ Add to basket</Button>
    }
    return <div className="flex flex-row gap-4 items-center">
      <Button onClick={() => removeFromBasket(pizza)}>-</Button>
      {count}
      <Button onClick={() => addToBasket(pizza)}>+</Button>
    </div>
  }

  return <article className="mx-0.5 px-2">
    <div className="flex flex-col max-w-sm rounded-lg bg-white p-4 shadow-md dark:bg-gray-800">
      <img src={pizza.pictureUrl} alt={`picture of ${pizza.name}`} className="h-40 w-full rounded-md object-cover"/>
      <h2 className="mt-2 text-lg font-semibold text-gray-800 dark:text-gray-100">{pizza.name}</h2>
      <p className="mt-1 text-gray-600 dark:text-gray-300">{pizza.description}</p>
      <div className="flex flex-row justify-between mt-2">
        <p className="mt-2 font-bold text-green-800 dark:text-green-300 self-start">{formatMoney(pizza.price)}</p>
        <PizzaCount />
      </div>
    </div>
  </article>
}

