export type NavLink = {
  title: string;
  href?: string;
  sublinks?: { title: string; href: string }[];
};

export const navLinks: NavLink[] = [
  { title: "Buy", href: "/buy" },
  { title: "Rent", href: "/rent" },
  { title: "Sell", href: "/sell" },
  {
    title: "Discover",
    sublinks: [
      { title: "For Sale", href: "/for-sale" },
      { title: "For Rent", href: "/for-rent" },
      { title: "Luxury Homes", href: "/luxury-homes" },
      { title: "New Developments", href: "/new-developments" },
    ],
  },
  { title: "Agents", href: "/agents" },
  { title: "Contact", href: "/contact" },
];
