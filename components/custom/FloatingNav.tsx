"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

import { BrandMark } from "@/components/custom/BrandMark";
import { MobileMenu } from "@/components/custom/MobileMenu";
import { ThemeSwitcher } from "@/components/custom/ThemeSwitcher";
import { navLinks, type NavItem } from "@/data/navigation";
import { cn } from "@/lib/utils";

/** DESIGN.md surface-enter timing. */
const transition = { duration: 0.28, ease: [0.22, 1, 0.36, 1] } as const;

function NavLinks({ items }: { items: NavItem[] }) {
  return (
    <ul className="flex items-center gap-1">
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            aria-current={item.current}
            className={cn(
              "relative flex min-h-control items-center rounded-full px-4 text-label-md transition-colors duration-hover ease-state",
              item.current ? "text-secondary-foreground" : "text-popover-foreground hover:bg-muted",
            )}
          >
            {item.current && (
              <motion.span
                layoutId="nav-active-pill"
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-secondary"
                transition={transition}
              />
            )}
            <span className="relative">{item.label}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** DESIGN.md floating navigation: a 64px glass capsule, opaque where backdrop blur is unsupported. */
export function FloatingNav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const items: NavItem[] = navLinks.map((link) => ({
    ...link,
    current: pathname === link.href ? "page" : pathname.startsWith(`${link.href}/`) ? "true" : undefined,
  }));

  return (
    <header className="site-header page-container sticky top-0 z-(--z-header) pt-4">
      <div className="mx-auto flex h-header w-full items-center justify-between gap-4 rounded-full border bg-popover p-2 pl-4 text-popover-foreground shadow-floating supports-backdrop-filter:bg-popover/92 supports-backdrop-filter:backdrop-blur-glass lg:w-fit lg:gap-8">
        <BrandMark />

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          <NavLinks items={items} />
          <ThemeSwitcher />
        </nav>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeSwitcher />
          <MobileMenu open={menuOpen} onOpenChange={setMenuOpen} items={items} />
        </div>
      </div>
    </header>
  );
}
