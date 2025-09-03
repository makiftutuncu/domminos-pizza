import {type BasketState} from "../basket.ts";
import {type Theme} from "../theme.ts";
import {type FC, type JSX} from "react";
import {useOrders} from "@/orders.ts";
import {formatMoney} from "@/money.ts";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card.tsx";
import {NavLink} from "react-router";
import {Error404} from "@/components/Error404.tsx";
import {PageLayout} from "@/components/PageLayout.tsx";
import type {Pizza} from "@/gql/graphql.ts";

type OrdersProps = {
  pizzas: Pizza[]
  basket: BasketState;
  emptyBasket: () => void;
  theme: Theme;
  setTheme: (newTheme: Theme) => void;
}

export const Orders: FC<OrdersProps> = ({pizzas, basket, emptyBasket, theme, setTheme}): JSX.Element => {
  const orders = useOrders()

  if (orders.length === 0) {
    return <Error404 pizzas={pizzas} basket={basket} emptyBasket={emptyBasket} theme={theme} setTheme={setTheme} error="No orders yet, aren't you hungry?" />
  }

  return <PageLayout pizzas={pizzas} basket={basket} emptyBasket={emptyBasket} theme={theme} setTheme={setTheme}>
    <section className="grid gap-4">
      {orders.map((order) =>
        <Card key={order.id} className="w-3xl">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-800 dark:text-gray-100">
              Order #{order.id}
            </CardTitle>
            <CardDescription>
              <p><strong>Name:</strong> {order.details.name}</p>
              <p><strong>Address:</strong> {order.details.address}</p>
              <p><strong>Phone:</strong> {order.details.phone}</p>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <section className="flex gap-2">
              {order.pizzas.map((pizzaInOrder) => {
                const pizza = pizzaInOrder.pizza
                return <Card key={pizza.id} className="w-3xs">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-gray-800 dark:text-gray-100">
                      <NavLink to={`/pizzas/${pizza.id}`}>
                        {pizza.name}
                      </NavLink>
                    </CardTitle>
                    <CardDescription className="font-bold text-green-800 dark:text-green-300">
                      <NavLink to={`/pizzas/${pizza.id}`}>
                        {formatMoney(pizza.price)}
                      </NavLink>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <NavLink to={`/pizzas/${pizza.id}`}>
                      <img src={pizza.pictureUrl} alt={`picture of ${pizza.name}`} className="h-40 w-full rounded-md object-cover"/>
                      <p className="mt-2 text-gray-600 dark:text-gray-300">{pizza.description}</p>
                    </NavLink>
                  </CardContent>
                </Card>
              }
              )}
            </section>
          </CardContent>
        </Card>
      )}
    </section>
  </PageLayout>
}
