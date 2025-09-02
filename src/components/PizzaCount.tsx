import type {FC, JSX} from "react";
import {Button} from "./ui/button.tsx";
import type {BasketState} from "../basket.ts";
import type {Pizza} from "@/gql/graphql.ts";

type PizzaCountProps = {
  basket: BasketState;
  pizza: Pizza;
  addToBasket: (pizza: Pizza) => void;
  removeFromBasket: (pizza: Pizza) => void;
}

export const PizzaCount: FC<PizzaCountProps> = ({basket, pizza, addToBasket, removeFromBasket}): JSX.Element => {
  const count = basket[pizza.id]?.count ?? 0;
  if (count === 0) {
    return <Button variant="outline" onClick={() => addToBasket(pizza)}>+ Add to basket</Button>
  }
  return <div className="flex flex-row gap-4 items-center">
    <Button variant={count == 1 ? "destructive" : "secondary"} onClick={() => removeFromBasket(pizza)}>
      {count === 1 ? "🗑️" : "-"}
    </Button>
    {count}
    <Button variant="default" onClick={() => addToBasket(pizza)}>+</Button>
  </div>
}
