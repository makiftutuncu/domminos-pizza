import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import type {Pizza, Order} from "@/gql/graphql.ts";

const pizzas: Pizza[] = [
  {
    id: '1',
    name: 'Margherita',
    price: 5,
    description: 'The classic pizza',
    pictureUrl: '/pizzas/pizza-margherita.png',
  },
  {
    id: '2',
    name: 'Pepperoni',
    price: 7,
    description: 'The classic pizza with added pepperoni',
    pictureUrl: '/pizzas/pizza-pepperoni.png',
  },
  {
    id: '3',
    name: 'Vegetariana',
    price: 7,
    description: 'Tomato sauce, mozzarella, mushrooms, pepper, onion, fresh spinach and fresh tomato.',
    pictureUrl: '/pizzas/pizza-vegetariana.png',
  },
  {
    id: '4',
    name: 'Hawaiian',
    price: 8,
    description: 'The pizza that makes Italians shake their heads',
    pictureUrl: '/pizzas/pizza-hawaii.png',
  },
];

const orders: Order[] = [];

// Schema
const typeDefs = `#graphql
    type Pizza {
        id: ID!
        name: String!
        price: Float!
        description: String!
        pictureUrl: String!
    }
    
    type OrderDetails {
        address: String!
        name: String!
        phone: String!
    }
    
    input PizzaInBasket {
      pizzaId: ID!
      count: Int!
    }
    
    type PizzaInOrder {
      pizza: Pizza!
      count: Int!
    }
    
    type Order {
        id: ID!
        details: OrderDetails!
        pizzas: [PizzaInOrder!]!
    }

    type Query {
        pizzas: [Pizza]
        orders: [Order]
    }

    type Mutation {
        createOrder(name: String!, address: String!, phone: String!, pizzas: [PizzaInBasket!]!): Order
    }
`;

const server = new ApolloServer({
  typeDefs,
  resolvers: {
    Query: {
      pizzas: () => pizzas,
      orders: () => orders.reverse(),
    },
    Mutation: {
      createOrder: (
        _,
        {
          address,
          name,
          phone,
          pizzas: pizzasInBasket,
        }: { address: string; name: string; phone: string; pizzas: { pizzaId: string, count: number }[] },
      ) => {
        const newOrder: Order = {
          id: String(orders.length + 1),
          details: {
            address,
            name,
            phone,
          },
          pizzas: pizzasInBasket
            .map((pizzaInBasket) => ({
              pizza: pizzas.find((p) => pizzaInBasket.pizzaId === p.id),
              count: pizzaInBasket.count
            }))
        };
        orders.push(newOrder);
        return newOrder;
      },
    },
  },
});

const { url } = await startStandaloneServer(server, {
  listen: { port: 3000 },
});

console.log(`🚀 Server ready at: ${url}`);
