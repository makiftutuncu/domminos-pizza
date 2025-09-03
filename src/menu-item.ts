export type MenuItem = {
  name: string;
  href: string;
}

export const menu: MenuItem[] = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "Orders",
    href: "/orders",
  },
  {
    name: "About",
    href: "/about",
  }
]
