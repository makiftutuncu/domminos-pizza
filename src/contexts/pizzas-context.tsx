import type {Pizza} from "@/gql/graphql.ts";
import {createContext} from "react";

export type PizzasContextData = {
  pizzas: Pizza[]
}

export const PizzasContext = createContext<PizzasContextData | undefined>(undefined)
