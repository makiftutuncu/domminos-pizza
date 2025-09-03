import {PizzaList} from "./PizzaList.tsx";
import {PageLayout} from "./PageLayout.tsx";
import {type FC, type JSX} from "react";

export const Home: FC = (): JSX.Element =>
  <PageLayout>
    <PizzaList />
  </PageLayout>
