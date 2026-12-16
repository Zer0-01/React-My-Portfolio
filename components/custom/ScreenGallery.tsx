"use client";

import { useId, useState } from "react";
import Image from "next/image";

import { ScreenLightbox } from "@/components/custom/ScreenLightbox";
import { Surface } from "@/components/custom/Surface";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

type ScreenGalleryProps = Pick<Project, "title" | "format" | "screens">;

/** Clicking or pressing Enter on a screen opens it full size in the lightbox. */
const openButtonClass = "absolute inset-0 cursor-zoom-in rounded-sm focus-visible:-outline-offset-2";

/** Mobile apps: every screen side by side at the real phone ratio (first three on small viewports).
    All current phone captures are ~0.46 wide-to-tall, so one ratio fits them all.
    The gallery is one tonal level above its parent; each screen frame one level above that. */
function MobileScreens({ title, screens }: Omit<ScreenGalleryProps, "format">) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <Surface className="rounded-md p-4 sm:p-8">
      <ul className="grid grid-cols-3 gap-4 md:grid-cols-5">
        {screens.map((src, index) => (
          <Surface
            as="li"
            key={src}
            className={cn("relative aspect-[591/1280] overflow-hidden rounded-sm", index >= 3 && "hidden md:block")}
          >
            <button
              type="button"
              aria-label={`View ${title} screen ${index + 1} of ${screens.length} full size`}
              onClick={() => setLightboxIndex(index)}
              className={openButtonClass}
            >
              <Image
                src={src}
                alt={`${title} screen ${index + 1} of ${screens.length}`}
                fill
                sizes="(min-width: 768px) 200px, 30vw"
                className="object-cover"
              />
            </button>
          </Surface>
        ))}
      </ul>
      <ScreenLightbox
        title={title}
        screens={screens}
        index={lightboxIndex}
        onIndexChange={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </Surface>
  );
}

/** Web apps: one large screen, with real thumbnails the visitor uses to switch screens. */
function DesktopScreens({ title, screens }: Omit<ScreenGalleryProps, "format">) {
  const [selected, setSelected] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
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
        <button
          type="button"
          aria-label={`View ${title} screen ${selected + 1} of ${screens.length} full size`}
          onClick={() => setLightboxIndex(selected)}
          className={cn(openButtonClass, "z-20")}
        />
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
      <ScreenLightbox
        title={title}
        screens={screens}
        index={lightboxIndex}
        onIndexChange={(index) => {
          setLightboxIndex(index);
          setSelected(index);
        }}
        onClose={() => setLightboxIndex(null)}
      />
    </Surface>
  );
}

export function ScreenGallery({ format, ...props }: ScreenGalleryProps) {
  if (props.screens.length === 0) return null;
  return format === "mobile" ? <MobileScreens {...props} /> : <DesktopScreens {...props} />;
}
