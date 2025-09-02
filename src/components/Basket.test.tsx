import { page } from '@vitest/browser/context';
import {Basket} from "./Basket.tsx";
import {pizzas} from "../models/pizza.ts";
import userEvent from "@testing-library/user-event"
import type {RenderResult} from "vitest-browser-react";
import {type FC, JSX, useState} from "react";
import type {BasketState} from "../basket.ts";

const expectEmptyBasketToBeEnabled = async (component: RenderResult) =>
  await expect.element(component.getByRole("button", {name: "empty-basket-button"})).to.toBeEnabled()

const expectEmptyBasketToBeDisabled = async (component: RenderResult) =>
  await expect.element(component.getByRole("button", {name: "empty-basket-button"})).to.toBeDisabled()

const expectBasketAmountToBe = async (result: RenderResult, amount: string) =>
  await expect.element(result.getByRole("button", {name: "basket-amount"})).to.have.toHaveTextContent(amount)

describe('Basket', () => {
  test('render as empty', async () => {
    const component = page.render(
      <Basket basket={{}} emptyBasket={() => {}} />,
    );
    await expectBasketAmountToBe(component, "€0.00");
    await expectEmptyBasketToBeDisabled(component)
  });

  test('render with some pizzas', async () => {
    const basket = {
      [pizzas[0].id]: { pizza: pizzas[0], count: 1 },
      [pizzas[1].id]: { pizza: pizzas[1], count: 2 },
    };
    const component = page.render(
      <Basket basket={basket} emptyBasket={() => {}} />,
    );
    await expectBasketAmountToBe(component, "€19.00");
    await expectEmptyBasketToBeEnabled(component)
  });

  test('empty the basket correctly', async () => {
    const user = userEvent.setup()
    const Wrapper: FC = (): JSX.Element => {
      const [basket, setBasket] = useState<BasketState>({
        [pizzas[0].id]: { pizza: pizzas[0], count: 1 },
        [pizzas[1].id]: { pizza: pizzas[1], count: 2 },
      })
      return <Basket basket={basket} emptyBasket={() => setBasket({})} />
    }
    const component = page.render(<Wrapper />);

    await expectBasketAmountToBe(component, "€19.00");
    const empty = await expectEmptyBasketToBeEnabled(component)

    await user.click(empty!);

    await expectBasketAmountToBe(component, "€0.00");
    await expectEmptyBasketToBeDisabled(component)
  });
});
