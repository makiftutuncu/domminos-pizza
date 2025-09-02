import type {FC, JSX} from "react";
import {formatMoney} from "../money.ts";
import {Button} from "./Button.tsx";
import type {BasketState} from "../basket.ts";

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
    <Button label="basket-amount" onClick={() => {}}>
      🛒 {formatMoney(total)}
    </Button>
    <Button label="empty-basket-button" onClick={emptyBasket} disabled={total === 0}>
      🗑
    </Button>
  </div>
}
