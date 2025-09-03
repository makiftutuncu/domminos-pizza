import type {FC, JSX, ReactNode} from "react";
import {useTheme} from "../theme.tsx";
import {NavBar} from "./NavBar.tsx";

type PageLayoutProps = {
  children: ReactNode;
}

export const PageLayout: FC<PageLayoutProps> = ({ children }): JSX.Element => {
  const {theme} = useTheme();
  return <main className={`min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100 ${theme}`}>
    <NavBar />
    <div className="flex flex-col p-4 gap-4 items-center justify-center">
      {children}
    </div>
  </main>
}

