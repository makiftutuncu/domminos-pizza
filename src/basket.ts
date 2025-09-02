import type {Pizza} from "./models/pizza.ts";
import {useState} from "react";

export type PizzaInBasket = {
  pizza: Pizza
  count: number
}

export type BasketState = Record<number, PizzaInBasket>

export type UseBasketHook = {
  basket: BasketState
  addToBasket: (pizza: Pizza) => void
  removeFromBasket: (pizza: Pizza) => void
  emptyBasket: () => void
}

export const useBasket = (): UseBasketHook => {
  const [basket, setBasket] = useState<BasketState>({});

  const addToBasket = (pizza: Pizza): void =>
    setBasket((oldState) => {
      const count = oldState[pizza.id]?.count ?? 0
      const newPizzaInBasket: PizzaInBasket = { pizza: pizza, count: count + 1 }
      return ({...oldState, [pizza.id]: newPizzaInBasket })
    })

  const removeFromBasket = (pizza: Pizza): void =>
    setBasket((oldState) => {
      const count = oldState[pizza.id]?.count ?? 0
      if (count === 0) {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { [pizza.id]: _, ...otherPizzasInBasket } = oldState;
        return otherPizzasInBasket;
      }
      const newPizzaInBasket: PizzaInBasket = { pizza: pizza, count: count - 1 }
      return ({...oldState, [pizza.id]: newPizzaInBasket })
    })

  const emptyBasket = (): void => setBasket({})

  return {basket, addToBasket, removeFromBasket, emptyBasket}
}
