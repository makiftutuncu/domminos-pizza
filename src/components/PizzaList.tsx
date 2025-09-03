import {type FC, type JSX} from "react";
import {PizzaItem} from "./PizzaItem.tsx";
import {usePizzas} from "@/pizzas.tsx";

export const PizzaList: FC = (): JSX.Element => {
  const {pizzas} = usePizzas()

  return <section className="grid grid-cols-3 gap-4 justify-items-center">
    {pizzas.map((pizza) =>
      <PizzaItem key={pizza.id} pizza={pizza}/>
    )}
  </section>
}
