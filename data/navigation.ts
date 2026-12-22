export const catalogLink = { href: "/projects", label: "Projects" } as const;

export interface NavLink {
  href: string;
  label: string;
}

/** Every main route, used by the navigation, the mobile menu and the footer. The logo links home. */
export const navLinks: NavLink[] = [
  catalogLink,
  { href: "/products", label: "Products" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
];

/** A rendered navigation link. */
export interface NavItem extends NavLink {
  /** "page" for the current route, "true" while on a page below it. */
  current?: "page" | "true";
}
