import {createContext, type ReactNode, useContext, useState} from "react";
import type {Pizza, PizzaInBasket} from "@/gql/graphql.ts";

export type BasketState = Record<string, PizzaInBasket>

export type BasketContextData = {
  basket: BasketState
  addToBasket: (pizza: Pizza) => void
  removeFromBasket: (pizza: Pizza) => void
  emptyBasket: () => void
}

const BasketContext = createContext<BasketContextData | undefined>(undefined)

export const BasketProvider = ({ children }: { children: ReactNode }) => {
  const [basket, setBasket] = useState<BasketState>({});

  const addToBasket = (pizza: Pizza): void =>
    setBasket((oldState) => {
      const count = oldState[pizza.id]?.count ?? 0
      const newPizzaInBasket: PizzaInBasket = { pizzaId: pizza.id, count: count + 1 }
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
      const newPizzaInBasket: PizzaInBasket = { pizzaId: pizza.id, count: count - 1 }
      return ({...oldState, [pizza.id]: newPizzaInBasket })
    })

  const emptyBasket = (): void => setBasket({})

  return <BasketContext.Provider value={{basket, addToBasket, removeFromBasket, emptyBasket}}>
    {children}
  </BasketContext.Provider>
}

export const useBasket = (): BasketContextData => {
  const ctx = useContext(BasketContext)
  if (!ctx) throw new Error("useBasket must be used within a BasketProvider");
  return ctx
}
