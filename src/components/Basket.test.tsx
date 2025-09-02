import {page, userEvent} from '@vitest/browser/context';
import {Basket} from "./Basket.tsx";
import {type RenderResult} from "vitest-browser-react";
import {type FC, type JSX, useState} from "react";
import type {BasketState} from "../basket.ts";
import type {Pizza} from "@/gql/graphql.ts";

const expectEmptyBasketToBeEnabled = async (component: RenderResult) =>
  await expect.element(component.getByRole("button", {name: "empty-basket-button"})).to.toBeEnabled()

const expectEmptyBasketToBeDisabled = async (component: RenderResult) =>
  await expect.element(component.getByRole("button", {name: "empty-basket-button"})).to.toBeDisabled()

const expectBasketAmountToBe = async (component: RenderResult, amount: string) =>
  await expect.element(component.getByRole("button", {name: "basket-amount"})).to.have.toHaveTextContent(amount)

const pizza1: Pizza = {
  id: '1',
  name: "Pizza 1",
  description: "Pizza 1",
  pictureUrl: "/pizza1.png",
  price: 5
}

const pizza2: Pizza = {
  id: '2',
  name: "Pizza 2",
  description: "Pizza 2",
  pictureUrl: "/pizza2.png",
  price: 10
}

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
      [pizza1.id]: { pizza: pizza1, count: 1 },
      [pizza2.id]: { pizza: pizza2, count: 2 },
    };
    const component = page.render(
      <Basket basket={basket} emptyBasket={() => {}} />,
    );
    await expectBasketAmountToBe(component, "€25.00");
    await expectEmptyBasketToBeEnabled(component)
  });

  test('empty the basket correctly', async () => {
    const Wrapper: FC = (): JSX.Element => {
      const [basket, setBasket] = useState<BasketState>({
        [pizza1.id]: { pizza: pizza1, count: 1 },
        [pizza2.id]: { pizza: pizza2, count: 2 },
      })
      return <Basket basket={basket} emptyBasket={() => setBasket({})} />
    }
    const component = page.render(<Wrapper />);

    await expectBasketAmountToBe(component, "€25.00");
    await expectEmptyBasketToBeEnabled(component)

    await userEvent.click(component.getByRole("button", {name: "empty-basket-button"}))

    await expectBasketAmountToBe(component, "€0.00");
    await expectEmptyBasketToBeDisabled(component)
  });
});
