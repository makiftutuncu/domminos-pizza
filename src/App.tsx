import {Home} from "./components/Home.tsx";
import {createBrowserRouter, RouterProvider} from "react-router";
import {About} from "./components/About.tsx";
import {Error404} from "./components/Error404.tsx";
import {useBasket} from "./basket.ts";
import {useTheme} from "./theme.ts";
import {PizzaDetail} from "./components/PizzaDetail.tsx";
import {Orders} from "@/components/Orders.tsx";
import {CreateOrder} from "@/components/CreateOrder.tsx";
import {usePizzas} from "@/pizzas.ts";

export const App = () => {
  const {basket, addToBasket, removeFromBasket, emptyBasket} = useBasket();
  const {theme, setTheme} = useTheme();
  const pizzas = usePizzas()
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Home
        pizzas={pizzas}
        basket={basket}
        addToBasket={addToBasket}
        removeFromBasket={removeFromBasket}
        emptyBasket={emptyBasket}
        theme={theme}
        setTheme={setTheme} />
    },
    {
      path: "/orders",
      element: <Orders
        pizzas={pizzas}
        basket={basket}
        emptyBasket={emptyBasket}
        theme={theme}
        setTheme={setTheme} />
    },
    {
      path: "/create-order",
      element: <CreateOrder
        pizzas={pizzas}
        basket={basket}
        addToBasket={addToBasket}
        removeFromBasket={removeFromBasket}
        emptyBasket={emptyBasket}
        theme={theme}
        setTheme={setTheme} />
    },
    {
      path: "/pizzas/:id",
      element: <PizzaDetail
        pizzas={pizzas}
        basket={basket}
        addToBasket={addToBasket}
        removeFromBasket={removeFromBasket}
        emptyBasket={emptyBasket}
        theme={theme}
        setTheme={setTheme} />
    },
    {
      path: "/about",
      element: <About
        pizzas={pizzas}
        basket={basket}
        emptyBasket={emptyBasket}
        theme={theme}
        setTheme={setTheme} />
    },
    {
      path: "*",
      element: <Error404
        pizzas={pizzas}
        basket={basket}
        emptyBasket={emptyBasket}
        theme={theme}
        setTheme={setTheme} />
    }
  ])

  return <RouterProvider router={router} />
}
