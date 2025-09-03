import type {FC, JSX} from "react";
import {Button} from "./ui/button.tsx";
import {useBasket} from "@/use-basket.ts";

type PizzaCountProps = {
  pizzaId: string
}

export const PizzaCount: FC<PizzaCountProps> = ({pizzaId}): JSX.Element => {
  const basket = useBasket(s => s.basket);
  const addToBasket = useBasket(s => s.addToBasket);
  const removeFromBasket = useBasket(s => s.removeFromBasket);
  const count = basket[pizzaId]?.count ?? 0;
  if (count === 0) {
    return <Button variant="outline" onClick={() => addToBasket(pizzaId)}>+ Add to basket</Button>
  }
  return <div className="flex flex-row gap-4 items-center">
    <Button variant={count == 1 ? "destructive" : "secondary"} onClick={() => removeFromBasket(pizzaId)}>
      {count === 1 ? "🗑️" : "-"}
    </Button>
    {count}
    <Button variant="default" onClick={() => addToBasket(pizzaId)}>+</Button>
  </div>
}
