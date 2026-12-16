"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

import { BrandMark } from "@/components/custom/BrandMark";
import { ContactButton } from "@/components/custom/ContactButton";
import { MobileMenu } from "@/components/custom/MobileMenu";
import { ThemeSwitcher } from "@/components/custom/ThemeSwitcher";
import { navSectionIds, navSections } from "@/data/navigation";
import { useActiveSection } from "@/lib/useActiveSection";
import { cn } from "@/lib/utils";

/** DESIGN.md surface-enter easing and state-change duration. */
const transition = { duration: 0.2, ease: [0.16, 1, 0.3, 1] } as const;

function NavLinks({ activeId }: { activeId: string | null }) {
  return (
    <ul className="flex items-center gap-1">
      {navSections.map((section) => {
        const isActive = activeId === section.id;
        return (
          <li key={section.id}>
            <Link
              href={`/#${section.id}`}
              aria-current={isActive ? "location" : undefined}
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
              <span className="relative">{section.label}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** DESIGN.md FloatingNav: a centred inverse petrol pill; amber marks the active section. */
export function FloatingNav() {
  const isHome = usePathname() === "/";
  const activeId = useActiveSection(navSectionIds, isHome);
  const [menuOpen, setMenuOpen] = useState(false);

  // Always visible: the bar stays pinned to the top while the page scrolls.
  return (
    <header className="page-container sticky top-0 z-(--z-navigation) pt-4">
      <div className="mx-auto flex w-full items-center justify-between gap-4 rounded-full bg-inverse-surface p-2 pl-4 text-inverse-on-surface shadow-floating md:w-fit">
        <BrandMark />

        <nav aria-label="Main navigation" className="hidden items-center gap-2 md:flex">
          <NavLinks activeId={activeId} />
          <ContactButton variant="accent" className="rounded-full focus-visible:outline-inverse-on-surface" />
          <ThemeSwitcher triggerVariant="ghost-inverse" triggerClassName="rounded-full" />
        </nav>

        <div className="flex items-center gap-1 md:hidden">
          <ThemeSwitcher triggerVariant="ghost-inverse" triggerClassName="rounded-full" />
          <MobileMenu open={menuOpen} onOpenChange={setMenuOpen} activeId={activeId} />
        </div>
      </div>
    </header>
  );
}
