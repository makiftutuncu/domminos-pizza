import type {FC, JSX} from "react";
import {PageLayout} from "./PageLayout.tsx";

export const About: FC = (): JSX.Element =>
  <PageLayout>
    <div className="p-4">
      <h1 className="text-2xl font-semibold">About</h1>
      <p className="mt-4">
        This is a simple pizza ordering app. You can choose from a list of
        pizzas and add them to your order. You can also clear your order.
        The
        app demonstrates the use of React Router, Context API, and
        Tailwind
        CSS.
      </p>
    </div>
  </PageLayout>
