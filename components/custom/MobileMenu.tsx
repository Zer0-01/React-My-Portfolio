"use client";

import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";

import { ContactButton } from "@/components/custom/ContactButton";
import { PortfolioButton } from "@/components/custom/PortfolioButton";
import type { NavItem } from "@/data/navigation";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: NavItem[];
}

/** Full-screen route list for small viewports. */
export function MobileMenu({ open, onOpenChange, items }: MobileMenuProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Trigger asChild>
        <PortfolioButton type="button" variant="ghost" size="icon" aria-label="Open menu">
          <Menu aria-hidden="true" className="size-5" />
        </PortfolioButton>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Content
          aria-describedby={undefined}
          className="page-container fixed inset-0 z-(--z-modal) flex flex-col overflow-y-auto bg-background animation-duration-enter ease-expressive data-[state=closed]:animation-duration-exit data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 lg:hidden"
        >
          <div className="flex shrink-0 items-center justify-between pt-6">
            <Dialog.Title className="font-sans text-label-lg text-muted-foreground">Menu</Dialog.Title>
            <Dialog.Close asChild>
              <PortfolioButton type="button" variant="ghost" size="icon" aria-label="Close menu">
                <X aria-hidden="true" className="size-5" />
              </PortfolioButton>
            </Dialog.Close>
          </div>

          <nav aria-label="Mobile navigation" className="my-8">
            <ul className="flex flex-col gap-2">
              {items.map((item) => (
                <li key={item.href}>
                  <Dialog.Close asChild>
                    <Link
                      href={item.href}
                      aria-current={item.current}
                      className={cn(
                        "flex min-h-14 items-center gap-3 rounded-full px-4 font-heading text-headline-md transition-colors duration-hover ease-state",
                        item.current ? "bg-secondary text-secondary-foreground" : "text-foreground hover:bg-muted",
                      )}
                    >
                      {item.label}
                      {/* A shape marks the current page too, so colour is never the only cue. */}
                      {item.current && <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-current" />}
                    </Link>
                  </Dialog.Close>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto border-t py-8">
            <ContactButton className="w-full" />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
