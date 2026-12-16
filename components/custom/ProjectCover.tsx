import Image from "next/image";

import { Surface } from "@/components/custom/Surface";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

type ProjectCoverProps = Pick<Project, "format" | "screens"> & { className?: string };

/**
 * A static preview from real screens at a stable 16:9 frame: three phone screens side by side for
 * mobile apps, the first screen for web apps. Decorative; the card's text names the project.
 */
export function ProjectCover({ format, screens, className }: ProjectCoverProps) {
  if (screens.length === 0) return null;
  const isMobile = format === "mobile";
  const shown = isMobile ? screens.slice(0, 3) : screens.slice(0, 1);

  return (
    <Surface className={cn("relative aspect-video overflow-hidden rounded-md", isMobile && "flex justify-center gap-3 p-4 sm:gap-4 sm:p-6", className)}>
      {shown.map((src) => (
        <Surface
          key={src}
          className={cn("relative overflow-hidden", isMobile ? "aspect-[591/1280] h-full rounded-sm" : "absolute inset-0")}
        >
          <Image
            src={src}
            alt=""
            fill
            sizes={isMobile ? "(min-width: 1024px) 140px, 25vw" : "(min-width: 1024px) 600px, 100vw"}
            className={cn("object-cover", !isMobile && "object-top")}
          />
        </Surface>
      ))}
    </Surface>
  );
}
