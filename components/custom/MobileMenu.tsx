"use client";

import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";

import { ContactButton } from "@/components/custom/ContactButton";
import { PortfolioButton } from "@/components/custom/PortfolioButton";
import { navSections } from "@/data/navigation";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activeId: string | null;
}

/** Full-screen sheet for small viewports. The trigger sits on the petrol navigation pill. */
export function MobileMenu({ open, onOpenChange, activeId }: MobileMenuProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Trigger asChild>
        <PortfolioButton type="button" variant="ghost-inverse" size="icon" className="rounded-full" aria-label="Open menu">
          <Menu aria-hidden="true" className="size-5" />
        </PortfolioButton>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Content
          aria-describedby={undefined}
          className="page-container fixed inset-0 z-(--z-dialog) flex flex-col bg-background duration-normal data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 md:hidden"
        >
          <div className="flex shrink-0 items-center justify-between pt-6">
            <Dialog.Title className="text-eyebrow uppercase text-muted-foreground">Menu</Dialog.Title>
            <Dialog.Close asChild>
              <PortfolioButton type="button" variant="ghost" size="icon" aria-label="Close menu">
                <X aria-hidden="true" className="size-5" />
              </PortfolioButton>
            </Dialog.Close>
          </div>

          <nav aria-label="Mobile navigation" className="mt-8">
            <ul className="flex flex-col gap-2">
              {navSections.map((section) => {
                const isActive = activeId === section.id;
                return (
                  <li key={section.id}>
                    <Dialog.Close asChild>
                      <Link
                        href={`/#${section.id}`}
                        aria-current={isActive ? "location" : undefined}
                        className={cn(
                          "flex min-h-14 items-center gap-3 rounded-sm text-headline-md transition-colors duration-fast ease-standard hover:text-foreground",
                          isActive ? "text-foreground" : "text-muted-foreground",
                        )}
                      >
                        {/* Shape marks the current section too, so colour is never the only cue. */}
                        <span
                          aria-hidden="true"
                          className={cn("size-2 shrink-0 rounded-full", isActive ? "bg-action-accent" : "bg-transparent")}
                        />
                        {section.label}
                      </Link>
                    </Dialog.Close>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-auto border-t border-divider py-8">
            <ContactButton variant="accent" className="w-full" />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
