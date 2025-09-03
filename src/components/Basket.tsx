import type {FC, JSX} from "react";
import {formatMoney} from "../money.ts";
import {Button} from "./ui/button.tsx";
import {NavLink} from "react-router";
import {usePizzas} from "@/hooks.ts";
import {useBasket} from "@/use-basket.ts";

export const Basket: FC = (): JSX.Element => {
  const {pizzas} = usePizzas()
  const basket = useBasket(s => s.basket);
  const emptyBasket = useBasket(s => s.emptyBasket);
  const total = Object.entries(basket).reduce(
    (sum, [, pizzaInBasket]) => sum + ((pizzas.find((p) => p.id === pizzaInBasket.pizzaId)?.price ?? 0) * pizzaInBasket.count),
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
