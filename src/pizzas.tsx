import { useQuery } from "urql";
import {graphql} from "./gql";
import {notEmpty} from "@/not-empty.ts";
import type {Pizza} from "@/gql/graphql.ts";
import {createContext, type ReactNode, useContext} from "react";

const pizzasQuery = graphql(/* GraphQL */`
  query pizzas {
    pizzas {
      id
      name
      price
      description
      pictureUrl
    }
  }
`)

export type PizzasContextData = {
  pizzas: Pizza[]
}

const PizzasContext = createContext<PizzasContextData | undefined>(undefined)

export const PizzasProvider = ({ children }: { children: ReactNode }) => {
  const [{ data, error }] = useQuery({ query: pizzasQuery })

  if (error) {
    throw error;
  }

  return <PizzasContext.Provider value={{ pizzas: data?.pizzas?.filter(notEmpty) ?? [] }}>
    {children}
  </PizzasContext.Provider>
}

export const usePizzas = () => {
  const ctx = useContext(PizzasContext)
  if (!ctx) throw new Error("usePizzas must be used within a PizzasProvider");
  return ctx
}
