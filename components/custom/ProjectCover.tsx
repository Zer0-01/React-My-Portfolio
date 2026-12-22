import Image from "next/image";

import { Surface, type SurfaceTone } from "@/components/custom/Surface";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectCoverProps extends Pick<Project, "format" | "screens"> {
  tone?: SurfaceTone;
  /** Set when the cover is the page's main image. */
  priority?: boolean;
  className?: string;
}

/**
 * A static preview from real screens in a stable 16:9 frame: three phone screens side by side for
 * mobile apps, the first screen for web apps. Decorative; nearby text names the project.
 */
export function ProjectCover({ format, screens, tone = "muted", priority, className }: ProjectCoverProps) {
  if (screens.length === 0) return null;
  const isMobile = format === "mobile";
  const shown = isMobile ? screens.slice(0, 3) : screens.slice(0, 1);

  return (
    <Surface
      tone={tone}
      className={cn("relative aspect-video overflow-hidden rounded-lg", isMobile && "flex justify-center gap-3 p-4 sm:gap-6 sm:p-6", className)}
    >
      {shown.map((src) => (
        <div key={src} className={cn("relative overflow-hidden", isMobile ? "aspect-phone h-full rounded-sm" : "absolute inset-0")}>
          <Image
            src={src}
            alt=""
            fill
            priority={priority}
            sizes={isMobile ? "(min-width: 1024px) 200px, 25vw" : "(min-width: 1024px) 800px, 100vw"}
            className={cn("object-cover", !isMobile && "object-top")}
          />
        </div>
      ))}
    </Surface>
  );
}
