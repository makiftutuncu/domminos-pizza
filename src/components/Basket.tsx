import type {FC, JSX} from "react";
import {formatMoney} from "../money.ts";
import type {BasketState} from "../basket.ts";
import {Button} from "./ui/button.tsx";

type BasketProps = {
  basket: BasketState
  emptyBasket: () => void
}

export const Basket: FC<BasketProps> = ({basket, emptyBasket}): JSX.Element => {
  const total = Object.entries(basket).reduce(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    (sum, [_, pizzaInBasket]) => sum + (pizzaInBasket.pizza.price * pizzaInBasket.count),
    0
  )

  return <div className="flex flex-row gap-4">
    <Button variant="outline" aria-label="basket-amount" onClick={() => {}}>
      🛒 {formatMoney(total)}
    </Button>
    <Button variant="destructive" aria-label="empty-basket-button" onClick={emptyBasket} disabled={total === 0}>
      🗑
    </Button>
  </div>
}
