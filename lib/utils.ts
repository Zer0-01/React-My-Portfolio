import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// Teach tailwind-merge the design-system tokens from app/globals.css so `text-label-lg`
// overrides `text-sm` instead of being mistaken for a text color, and `shadow-popover`
// overrides `shadow-md` instead of being mistaken for a shadow color.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "headline-display",
            "headline-lg",
            "headline-md",
            "headline-sm",
            "title-lg",
            "body-lg",
            "body-md",
            "body-sm",
            "label-lg",
            "label-md",
            "label-sm",
            "caption",
            "eyebrow",
            "technical",
            "code",
          ],
        },
      ],
      shadow: [{ shadow: ["floating", "popover", "dialog"] }],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
