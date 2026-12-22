"use client";

import { type KeyboardEvent, useRef } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

import { PortfolioButton } from "@/components/custom/PortfolioButton";

interface ScreenLightboxProps {
  title: string;
  screens: string[];
  /** The open screen, or null when closed. */
  index: number | null;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

/**
 * DESIGN.md lightbox: full-size screens in a dialog over the overlay, with previous/next buttons,
 * arrow keys and a caption. Radix Dialog traps focus and closes on Escape. It only restores focus to a
 * `Dialog.Trigger`, and this dialog is opened by several buttons, so it remembers the opener itself.
 */
export function ScreenLightbox({ title, screens, index, onIndexChange, onClose }: ScreenLightboxProps) {
  const openerRef = useRef<HTMLElement | null>(null);
  const isOpen = index !== null;
  const current = index ?? 0;
  const hasPrevious = current > 0;
  const hasNext = current < screens.length - 1;

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft" && hasPrevious) onIndexChange(current - 1);
    if (event.key === "ArrowRight" && hasNext) onIndexChange(current + 1);
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-(--z-modal) bg-overlay animation-duration-enter ease-expressive data-[state=closed]:animation-duration-exit data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          aria-describedby={undefined}
          onKeyDown={handleKeyDown}
          onOpenAutoFocus={() => {
            openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            openerRef.current?.focus();
          }}
          className="fixed inset-2 z-(--z-modal) flex flex-col rounded-xl bg-popover p-3 text-popover-foreground shadow-modal animation-duration-enter ease-expressive data-[state=closed]:animation-duration-exit data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 sm:inset-6 sm:p-4 lg:inset-10"
        >
          <div className="flex items-center justify-between gap-4 pl-2">
            <Dialog.Title className="truncate text-headline-sm">{title}</Dialog.Title>
            <Dialog.Close asChild>
              <PortfolioButton type="button" variant="ghost" size="icon" aria-label="Close">
                <X aria-hidden="true" className="size-5" />
              </PortfolioButton>
            </Dialog.Close>
          </div>

          <div className="relative mt-2 min-h-0 flex-1">
            {isOpen && (
              <Image
                key={screens[current]}
                src={screens[current]}
                alt={`${title} screen ${current + 1} of ${screens.length}`}
                fill
                sizes="100vw"
                className="object-contain"
              />
            )}
          </div>

          <div className="mt-2 flex items-center justify-center gap-4">
            <PortfolioButton
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Previous screen"
              disabled={!hasPrevious}
              onClick={() => onIndexChange(current - 1)}
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </PortfolioButton>
            <p aria-live="polite" className="min-w-28 text-center text-label-md">
              Screen {current + 1} of {screens.length}
            </p>
            <PortfolioButton
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Next screen"
              disabled={!hasNext}
              onClick={() => onIndexChange(current + 1)}
            >
              <ChevronRight aria-hidden="true" className="size-5" />
            </PortfolioButton>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
