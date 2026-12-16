export interface NavSection {
  id: string;
  label: string;
}

/** Home page sections, in the order they appear on the page. */
export const navSections = [
  { id: "about", label: "About" },
  { id: "projects", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Stack" },
] as const satisfies readonly NavSection[];

export const navSectionIds = navSections.map(({ id }) => id);

/** The full project catalogue, linked from the navigation alongside the home sections. */
export const catalogLink = { href: "/projects", label: "Projects" } as const;

/** A rendered navigation link. */
export interface NavItem {
  href: string;
  label: string;
  /** "location" for the home section in view, "page" for the current route. */
  current?: "location" | "page";
}
