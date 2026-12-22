"use client";

import { useEffect, useState } from "react";
import { Monitor, Moon, Sun, SunMoon, type LucideIcon } from "lucide-react";
import { useTheme } from "next-themes";

import { PortfolioButton } from "@/components/custom/PortfolioButton";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const themes: { value: string; label: string; Icon: LucideIcon }[] = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "system", label: "System", Icon: Monitor },
];

/** DESIGN.md ThemeSwitcher: labelled Light / Dark / System choice; next-themes persists it. */
export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // The stored preference is only known in the browser; render a neutral trigger until then.
  useEffect(() => {
    setMounted(true);
  }, []);

  const current = mounted ? themes.find((option) => option.value === theme) : undefined;
  const TriggerIcon = current?.Icon ?? SunMoon;

  return (
    // Non-modal: a modal menu locks scrolling with `overflow: hidden` on <body>, which makes the
    // sticky FloatingNav (and this menu's trigger) jump to the top of the document when scrolled.
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <PortfolioButton
          type="button"
          variant="ghost"
          size="icon"
          aria-label={current ? `Color theme: ${current.label}` : "Choose color theme"}
        >
          <TriggerIcon aria-hidden="true" className="size-5" />
        </PortfolioButton>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="z-(--z-popover) min-w-40 shadow-floating">
        <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
          {themes.map(({ value, label, Icon }) => (
            <DropdownMenuRadioItem
              key={value}
              value={value}
              className="min-h-control text-label-md text-popover-foreground focus:bg-secondary focus:text-secondary-foreground"
            >
              <Icon aria-hidden="true" />
              {label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
