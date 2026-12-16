"use client";

import { useId, useState } from "react";
import Image from "next/image";

import { Surface } from "@/components/custom/Surface";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

type ScreenGalleryProps = Pick<Project, "title" | "format" | "screens">;

/** Mobile apps: every screen side by side at the real phone ratio (first three on small viewports).
    All current phone captures are ~0.46 wide-to-tall, so one ratio fits them all.
    The gallery is one tonal level above its parent; each screen frame one level above that. */
function MobileScreens({ title, screens }: Omit<ScreenGalleryProps, "format">) {
  return (
    <Surface className="rounded-md p-4 sm:p-8">
      <ul className="grid grid-cols-3 gap-4 md:grid-cols-5">
        {screens.map((src, index) => (
          <Surface
            as="li"
            key={src}
            className={cn("relative aspect-[591/1280] overflow-hidden rounded-sm", index >= 3 && "hidden md:block")}
          >
            <Image
              src={src}
              alt={`${title} screen ${index + 1} of ${screens.length}`}
              fill
              sizes="(min-width: 768px) 200px, 30vw"
              className="object-cover"
            />
          </Surface>
        ))}
      </ul>
    </Surface>
  );
}

/** Web apps: one large screen, with real thumbnails the visitor uses to switch screens. */
function DesktopScreens({ title, screens }: Omit<ScreenGalleryProps, "format">) {
  const [selected, setSelected] = useState(0);
  const panelId = useId();

  return (
    <Surface className="rounded-md p-4 sm:p-8">
      <Surface id={panelId} className="relative aspect-video overflow-hidden rounded-sm">
        {/* Every screen stays mounted so each one is already loaded before it is shown.
            The selected screen fades in on top; the previous one hides only after that fade ends. */}
        {screens.map((src, index) => {
          const isSelected = index === selected;
          return (
            <div
              key={src}
              aria-hidden={!isSelected}
              className={cn(
                "absolute inset-0 transition-opacity duration-fast ease-standard",
                isSelected ? "z-10 opacity-100" : "opacity-0 delay-150",
              )}
            >
              <Image
                src={src}
                alt={isSelected ? `${title} screen ${index + 1} of ${screens.length}` : ""}
                fill
                sizes="(min-width: 1152px) 1088px, 100vw"
                className="object-cover object-top"
              />
            </div>
          );
        })}
      </Surface>

      <ul
        aria-label={`${title} screens`}
        className="mt-4 grid max-w-md gap-2"
        style={{ gridTemplateColumns: `repeat(${screens.length}, minmax(0, 1fr))` }}
      >
        {screens.map((src, index) => {
          const isSelected = index === selected;
          return (
            <li key={src}>
              <button
                type="button"
                aria-label={`Show screen ${index + 1} of ${screens.length}`}
                aria-pressed={isSelected}
                aria-controls={panelId}
                onClick={() => setSelected(index)}
                className={cn(
                  "relative block aspect-video w-full overflow-hidden rounded-xs border-2 transition-colors duration-fast ease-standard",
                  isSelected ? "border-control-outline-primary" : "border-transparent hover:border-outline",
                )}
              >
                <Image src={src} alt="" fill sizes="80px" className="object-cover object-top" />
              </button>
            </li>
          );
        })}
      </ul>
    </Surface>
  );
}

export function ScreenGallery({ format, ...props }: ScreenGalleryProps) {
  if (props.screens.length === 0) return null;
  return format === "mobile" ? <MobileScreens {...props} /> : <DesktopScreens {...props} />;
}
