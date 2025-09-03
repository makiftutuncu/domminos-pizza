import type {FC, JSX, ReactNode} from "react";
import {PageLayout} from "./PageLayout.tsx";
import {Button} from "./ui/button.tsx";
import {NavLink} from "react-router";

type Error404Props = {
  error?: ReactNode
}

export const Error404: FC<Error404Props> = ({error}): JSX.Element =>
  <PageLayout>
    <h1 className="text-2xl font-semibold">Not Found</h1>
    <p>
      {error || "The page you're looking for doesn't exist."}
    </p>
    <NavLink to="/">
      <Button variant="outline" className="">See the Pizzas 🍕</Button>
    </NavLink>
  </PageLayout>
