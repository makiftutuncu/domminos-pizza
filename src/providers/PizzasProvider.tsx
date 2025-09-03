import { useQuery } from "urql";
import {notEmpty} from "@/not-empty.ts";
import {type ReactNode} from "react";
import { PizzasContext } from "@/contexts/pizzas-context";
import {graphql} from "@/gql";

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

export const PizzasProvider = ({ children }: { children: ReactNode }) => {
  const [{ data, error }] = useQuery({ query: pizzasQuery })

  if (error) {
    throw error;
  }

  return <PizzasContext.Provider value={{ pizzas: data?.pizzas?.filter(notEmpty) ?? [] }}>
    {children}
  </PizzasContext.Provider>
}
