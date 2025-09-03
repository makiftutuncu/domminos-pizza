import {useMutation} from "urql";
import {graphql} from "@/gql";
import type {BasketState} from "@/basket.tsx";
import type {OrderDetails} from "@/gql/graphql.ts";

const createOrderMutation = graphql(`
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
`)

export const useCreateOrder = () => {
  const [, complete] = useMutation(createOrderMutation)
  return async (details: OrderDetails, basket: BasketState) => {
    await complete({
      name: details.name,
      address: details.address,
      phone: details.phone,
      pizzas: Object.values(basket)
    })
  }
}
