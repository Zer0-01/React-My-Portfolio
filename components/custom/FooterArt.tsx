import Image from "next/image";

import { cn } from "@/lib/utils";

const artwork = { width: 2172, height: 494, alt: "", sizes: "(min-width: 768px) 100vw, 775px" };

/** Phones keep a fixed height and crop the sides; wider screens show the whole skyline. The top edge
    fades into the page. */
const artworkClass = "h-44 w-full mask-t-from-90% object-cover md:h-auto";

/**
 * Kuala Lumpur skyline that closes every page: day in the light theme, night in the dark one.
 * Lazy loading skips the image hidden by the theme. Decorative; both files were generated with Codex.
 */
export function FooterArt() {
  return (
    <div data-reveal className="pointer-events-none select-none">
      <div data-reveal-image>
        <Image {...artwork} src="/footer/skyline-light.webp" className={cn(artworkClass, "dark:hidden")} />
        <Image {...artwork} src="/footer/skyline-dark.webp" className={cn(artworkClass, "hidden dark:block")} />
      </div>
    </div>
  );
}
