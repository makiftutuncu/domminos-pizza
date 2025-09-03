import type {Order} from "@/gql/graphql.ts";
import {graphql} from "@/gql";
import {useQuery} from "urql";
import {notEmpty} from "@/not-empty.ts";

const ordersQuery = graphql(`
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
`)

export const useOrders = (): Order[] => {
  const [{ data, error }] = useQuery({ query: ordersQuery })

  if (error) {
    throw error;
  }

  return data?.orders?.filter(notEmpty) ?? []
}
