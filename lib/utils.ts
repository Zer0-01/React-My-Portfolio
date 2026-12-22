import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// Teach tailwind-merge the design-system tokens from app/globals.css so `text-label-lg`
// overrides `text-sm` instead of being mistaken for a text color, and `shadow-floating`
// overrides `shadow-md` instead of being mistaken for a shadow color.
// The spacing names let `size-control` replace `h-auto`.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      spacing: ["page", "grid", "section", "card", "control", "header"],
    },
    classGroups: {
      "font-size": [
        {
          text: [
            "display-xl",
            "display-lg",
            "headline-xl",
            "headline-lg",
            "headline-md",
            "headline-sm",
            "body-xl",
            "body-lg",
            "body-md",
            "body-sm",
            "label-lg",
            "label-md",
            "label-sm",
            "caption",
            "mono",
            "code",
          ],
        },
      ],
      shadow: [{ shadow: ["lift", "floating", "modal"] }],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
