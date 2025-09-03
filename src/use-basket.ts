import type {PizzaInBasket} from "@/gql/graphql.ts";
import {create} from "zustand";

type BasketContextData = {
  basket: Record<string, PizzaInBasket>
  addToBasket: (pizzaId: string) => void
  removeFromBasket: (pizzaId: string) => void
  emptyBasket: () => void
}

export const useBasket = create<BasketContextData>(
  (set) => {
    console.log("useBasket");
    return ({
      basket: {},
      addToBasket: (pizzaId: string) => {
        set((state) => {
          const count = state.basket[pizzaId]?.count ?? 0
          const newPizzaInBasket: PizzaInBasket = {pizzaId: pizzaId, count: count + 1}
          return ({...state, basket: {...state.basket, [pizzaId]: newPizzaInBasket}})
        }, true)
      },
      removeFromBasket: (pizzaId: string) => {
        set((state) => {
          const count = state.basket[pizzaId]?.count ?? 0
          if (count === 0) {
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const {[pizzaId]: _, ...otherPizzasInBasket} = state.basket;
            return otherPizzasInBasket;
          }
          const newPizzaInBasket: PizzaInBasket = {pizzaId: pizzaId, count: count - 1}
          return ({...state, basket: {...state.basket, [pizzaId]: newPizzaInBasket}})
        }, true)
      },
      emptyBasket: () => {
        set((state) => ({...state, basket: {}}), true)
      }
    })
  }
);
