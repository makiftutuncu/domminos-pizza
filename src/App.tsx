import {Home} from "./components/Home.tsx";
import {createBrowserRouter, RouterProvider} from "react-router";
import {About} from "./components/About.tsx";
import {Error404} from "./components/Error404.tsx";
import {useBasket} from "./basket.ts";
import {useTheme} from "./theme.ts";
import {PizzaDetail} from "./components/PizzaDetail.tsx";
import {cacheExchange, Client, fetchExchange, Provider} from "urql";

const client = new Client({
  url: 'http://localhost:3000/graphql',
  exchanges: [cacheExchange, fetchExchange],
  suspense: true,
  fetchOptions: {
    headers: {
      "Content-Type": "application/json"
    }
  }
})

export const App = () => {
  const {basket, addToBasket, removeFromBasket, emptyBasket} = useBasket();
  const {theme, setTheme} = useTheme();
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Home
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
        basket={basket}
        emptyBasket={emptyBasket}
        theme={theme}
        setTheme={setTheme} />
    },
    {
      path: "*",
      element: <Error404
        basket={basket}
        emptyBasket={emptyBasket}
        theme={theme}
        setTheme={setTheme} />
    }
  ])

  return <Provider value={client}>
    <RouterProvider router={router} />
  </Provider>;
}
