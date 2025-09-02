import { useQuery } from "urql";
import {graphql} from "./gql";

const PIZZAS = graphql(/* GraphQL */`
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
  const [{ data, error }] = useQuery({ query: PIZZAS })

  if (error) {
    throw error;
  }

  return data?.pizzas?.filter(notEmpty) ?? []
}

function notEmpty<T>(v: T | undefined | null): v is T {
  return Boolean(v);
}
