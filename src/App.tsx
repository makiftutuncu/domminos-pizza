import {NavBar} from "./components/NavBar.tsx";
import {PizzaList} from "./components/PizzaList.tsx";
import {useBasket} from "./basket.ts";
import {useTheme} from "./theme.ts";
import {pizzas} from "./models/pizza.ts";

export const App = () => {
  const { basket, addToBasket, removeFromBasket, emptyBasket } = useBasket();
  const { theme, setTheme } = useTheme();

  return <main className={`min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100 ${theme}`}>
    <NavBar basket={basket} emptyBasket={emptyBasket} theme={theme} setTheme={setTheme}  />
    <PizzaList pizzas={pizzas} basket={basket} addToBasket={addToBasket} removeFromBasket={removeFromBasket} />
  </main>
}
