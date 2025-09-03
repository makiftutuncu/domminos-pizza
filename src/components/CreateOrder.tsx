import {type BasketState} from "../basket.ts";
import {type Theme} from "../theme.ts";
import {type FC, type JSX} from "react";
import {formatMoney} from "@/money.ts";
import {useForm} from "react-hook-form";
import {Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card.tsx";
import {NavLink, useNavigate} from "react-router";
import {PageLayout} from "@/components/PageLayout.tsx";
import {PizzaCount} from "@/components/PizzaCount.tsx";
import type {Pizza} from "@/gql/graphql.ts";
import {Button} from "@/components/ui/button.tsx";
import { z } from 'zod';
import {Form, FormField, FormItem, FormMessage} from "@/components/ui/form.tsx";
import {Input} from "@/components/ui/input.tsx";
import { zodResolver } from '@hookform/resolvers/zod';
import {useCreateOrder} from "@/create-order.ts";

type CreateOrderProps = {
  pizzas: Pizza[]
  basket: BasketState;
  addToBasket: (pizza: Pizza) => void
  removeFromBasket: (pizza: Pizza) => void
  emptyBasket: () => void;
  theme: Theme;
  setTheme: (newTheme: Theme) => void;
}

const ZodOrderDetails = z.object({
  name: z.string().nonempty({ error: 'Name is required' }).trim(),
  address: z.string().nonempty({ error: 'Address is required' }).trim(),
  phone: z.string().regex(/^\d{10}$/, { error: "Phone is invalid" }).trim(),
});
type ZodOrderDetails = z.infer<typeof ZodOrderDetails>;

export const CreateOrder: FC<CreateOrderProps> = ({pizzas, basket, addToBasket, removeFromBasket, emptyBasket, theme, setTheme}): JSX.Element => {
  const form = useForm<ZodOrderDetails>({
    resolver: zodResolver(ZodOrderDetails),
    defaultValues: {
      name: "",
      address: "",
      phone: ""
    }
  })

  const createOrder = useCreateOrder()

  const navigate = useNavigate();

  const onOrderSubmit = async (details: ZodOrderDetails) => {
    await createOrder({ name: details.name, address: details.address, phone: details.phone }, basket)
    form.reset()
    emptyBasket()
    await navigate("/orders")
  }

  const formField = (field: keyof ZodOrderDetails, label: string): JSX.Element =>
    <FormField
      control={form.control}
      name={field}
      render={({field}) => (
        <FormItem>
          <Input {...field} placeholder={label} />
          <FormMessage />
        </FormItem>
      )}
    />

  return <PageLayout pizzas={pizzas} basket={basket} emptyBasket={emptyBasket} theme={theme} setTheme={setTheme}>
    <Card className="w-3xl">
      <CardHeader>
        <CardTitle className="text-lg font-semibold text-gray-800 dark:text-gray-100">
          Provide Your Details for Your Order
        </CardTitle>
      </CardHeader>
      <CardContent>
        <section className="flex gap-4">
          {Object.entries(basket).map(([, pizzaInBasket]) => {
            const pizza = pizzas.find((p) => p.id === pizzaInBasket.pizzaId)
            return pizza
              ? <Card key={pizza.id} className="w-2xs">
                  <CardHeader>
                    <CardTitle className="text-lg font-semibold text-gray-800 dark:text-gray-100">
                      <NavLink to={`/pizzas/${pizza.id}`}>
                        {pizza.name} x {pizzaInBasket.count}
                      </NavLink>
                    </CardTitle>
                    <CardDescription className="font-bold text-green-800 dark:text-green-300">
                      <NavLink to={`/pizzas/${pizza.id}`}>
                        {formatMoney(pizza.price * pizzaInBasket.count)}
                      </NavLink>
                    </CardDescription>
                    <CardAction>
                      <PizzaCount basket={basket} pizza={pizza}
                                  addToBasket={() => addToBasket(pizza)}
                                  removeFromBasket={() => removeFromBasket(pizza)}/>
                    </CardAction>
                  </CardHeader>
                  <CardContent>
                    <NavLink to={`/pizzas/${pizza.id}`}>
                      <img src={pizza.pictureUrl} alt={`picture of ${pizza.name}`}
                           className="h-40 w-full rounded-md object-cover"/>
                      <p className="mt-2 text-gray-600 dark:text-gray-300">{pizza.description}</p>
                    </NavLink>
                  </CardContent>
                </Card>
                : <></>
          })}
        </section>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onOrderSubmit)}
            className="space-y-2 py-4 flex flex-col gap-4"
          >
            {formField("name", "Name")}
            {formField("address", "Address")}
            {formField("phone", "Phone")}
            <Button type="submit" className="self-center" size="lg" disabled={!form.formState.isValid}>Place Order</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  </PageLayout>
}
