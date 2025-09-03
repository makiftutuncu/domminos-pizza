import { useQuery } from "urql";
import {graphql} from "./gql";
import {notEmpty} from "@/not-empty.ts";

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

export const usePizzas = () => {
  const [{ data, error }] = useQuery({ query: pizzasQuery })

  if (error) {
    throw error;
  }

  return data?.pizzas?.filter(notEmpty) ?? []
}
