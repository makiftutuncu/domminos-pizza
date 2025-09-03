import {useContext} from "react";
import {ThemeContext, type ThemeContextData} from "@/contexts/theme-context.ts";
import {PizzasContext, type PizzasContextData} from "@/contexts/pizzas-context.tsx";
import {useMutation, useQuery} from "urql";
import {graphql} from "@/gql";
import type {Order, OrderDetails, PizzaInBasket} from "@/gql/graphql.ts";
import {notEmpty} from "@/not-empty.ts";

export const useTheme = (): ThemeContextData => {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error("useTheme must be used within a ThemeContext");
  return ctx
}

export const usePizzas = (): PizzasContextData => {
  const ctx = useContext(PizzasContext)
  if (!ctx) throw new Error("usePizzas must be used within a PizzasProvider");
  return ctx
}

export const useOrders = (): Order[] => {
  const [{ data, error }] = useQuery({ query: graphql(`
  query orders {
    orders {
      id
      details {
        name
        address
        phone
      }
      pizzas {
        pizza {
          id
          name
          price
          description
          pictureUrl
        }
        count
      }
    }
  }
`) })

  if (error) {
    throw error;
  }

  return data?.orders?.filter(notEmpty) ?? []
}

export const useCreateOrder = () => {
  const [, complete] = useMutation(graphql(`
  mutation CreateOrder($name: String!, $address: String!, $phone: String!, $pizzas: [PizzaInBasket!]!) {
    createOrder(name: $name, address: $address, phone: $phone, pizzas: $pizzas) {
      id
      details {
        name
        address
        phone
      }
      pizzas {
        pizza {
          id
          name
          price
          description
          pictureUrl
        }
        count
      }
    }
  }
`))
  return async (details: OrderDetails, basket: Record<string, PizzaInBasket>) => {
    await complete({
      name: details.name,
      address: details.address,
      phone: details.phone,
      pizzas: Object.values(basket)
    })
  }
}
