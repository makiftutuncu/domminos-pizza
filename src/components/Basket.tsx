import type {FC, JSX} from "react";
import {formatMoney} from "../money.ts";
import {Button} from "./ui/button.tsx";
import {NavLink} from "react-router";
import type {BasketState} from "@/basket.ts";
import type {Pizza} from "@/gql/graphql.ts";

type BasketProps = {
  pizzas: Pizza[]
  basket: BasketState
  emptyBasket: () => void
}

export const Basket: FC<BasketProps> = ({pizzas, basket, emptyBasket}): JSX.Element => {
  const total = Object.entries(basket).reduce(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    (sum, [_, pizzaInBasket]) => sum + ((pizzas.find((p) => p.id === pizzaInBasket.pizzaId)?.price ?? 0) * pizzaInBasket.count),
    0
  )

  const basketButton = <Button variant="outline" aria-label="basket-amount">
    🛒 {formatMoney(total)}
  </Button>

  return <div className="flex flex-row gap-4">
    {total === 0
      ? <>{basketButton}</>
      : <NavLink to="/create-order">{basketButton}</NavLink>
    }
    <Button variant="destructive" aria-label="empty-basket-button" onClick={emptyBasket} disabled={total === 0}>
      🗑
    </Button>
  </div>
}
