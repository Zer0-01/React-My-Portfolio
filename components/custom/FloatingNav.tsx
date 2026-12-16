"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

import { BrandMark } from "@/components/custom/BrandMark";
import { ContactButton } from "@/components/custom/ContactButton";
import { MobileMenu } from "@/components/custom/MobileMenu";
import { ThemeSwitcher } from "@/components/custom/ThemeSwitcher";
import { catalogLink, navSectionIds, navSections, type NavItem } from "@/data/navigation";
import { useActiveSection } from "@/lib/useActiveSection";
import { cn } from "@/lib/utils";

/** DESIGN.md surface-enter easing and state-change duration. */
const transition = { duration: 0.2, ease: [0.16, 1, 0.3, 1] } as const;

function NavLinks({ items }: { items: NavItem[] }) {
  return (
    <ul className="flex items-center gap-1">
      {items.map((item) => {
        const isActive = item.current !== undefined;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={item.current}
              className={cn(
                "relative flex min-h-control items-center rounded-full px-4 text-label-md transition-colors duration-fast ease-standard",
                "focus-visible:outline-inverse-on-surface",
                isActive ? "text-on-action-accent" : "text-inverse-muted hover:bg-inverse-on-surface/10 hover:text-inverse-on-surface",
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="nav-active-pill"
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-action-accent"
                  transition={transition}
                />
              )}
              <span className="relative">{item.label}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** DESIGN.md FloatingNav: a centred inverse petrol pill; amber marks the active section. */
export function FloatingNav() {
  const pathname = usePathname();
  const activeId = useActiveSection(navSectionIds, pathname === "/");
  const [menuOpen, setMenuOpen] = useState(false);

  const items: NavItem[] = [
    ...navSections.map((section) => ({
      href: `/#${section.id}`,
      label: section.label,
      current: activeId === section.id ? ("location" as const) : undefined,
    })),
    { ...catalogLink, current: pathname === catalogLink.href ? "page" : undefined },
  ];

  // Always visible: the bar stays pinned to the top while the page scrolls.
  return (
    <header className="page-container sticky top-0 z-(--z-navigation) pt-4">
      <div className="mx-auto flex w-full items-center justify-between gap-4 rounded-full bg-inverse-surface p-2 pl-4 text-inverse-on-surface shadow-floating lg:w-fit">
        <BrandMark />

        <nav aria-label="Main navigation" className="hidden items-center gap-2 lg:flex">
          <NavLinks items={items} />
          <ContactButton variant="accent" className="rounded-full focus-visible:outline-inverse-on-surface" />
          <ThemeSwitcher triggerVariant="ghost-inverse" triggerClassName="rounded-full" />
        </nav>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeSwitcher triggerVariant="ghost-inverse" triggerClassName="rounded-full" />
          <MobileMenu open={menuOpen} onOpenChange={setMenuOpen} items={items} />
        </div>
      </div>
    </header>
  );
}
