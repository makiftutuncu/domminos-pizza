import {Home} from "./components/Home.tsx";
import {createBrowserRouter, RouterProvider} from "react-router";
import {About} from "./components/About.tsx";
import {Error404} from "./components/Error404.tsx";
import {ThemeProvider} from "./theme.tsx";
import {PizzaDetail} from "./components/PizzaDetail.tsx";
import {Orders} from "@/components/Orders.tsx";
import {CreateOrder} from "@/components/CreateOrder.tsx";
import {PizzasProvider} from "@/pizzas.tsx";
import {BasketProvider} from "@/basket.tsx";

export const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      Component: Home
    },
    {
      path: "/orders",
      Component: Orders
    },
    {
      path: "/create-order",
      Component: CreateOrder
    },
    {
      path: "/pizzas/:id",
      Component: PizzaDetail
    },
    {
      path: "/about",
      Component: About
    },
    {
      path: "*",
      Component: Error404
    }
  ])

  return <ThemeProvider>
    <PizzasProvider>
      <BasketProvider>
        <RouterProvider router={router} />
      </BasketProvider>
    </PizzasProvider>
  </ThemeProvider>
}
