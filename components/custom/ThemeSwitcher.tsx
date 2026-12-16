"use client";

import { useEffect, useState, type ComponentProps } from "react";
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

interface ThemeSwitcherProps {
  /** Use "ghost-inverse" on the petrol navigation pill. */
  triggerVariant?: Extract<ComponentProps<typeof PortfolioButton>["variant"], "ghost" | "ghost-inverse">;
  triggerClassName?: string;
}

/** DESIGN.md ThemeSwitcher: labelled Light / Dark / System choice; next-themes persists it. */
export function ThemeSwitcher({ triggerVariant = "ghost", triggerClassName }: ThemeSwitcherProps) {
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
          variant={triggerVariant}
          size="icon"
          className={triggerClassName}
          aria-label={current ? `Color theme: ${current.label}` : "Choose color theme"}
        >
          <TriggerIcon aria-hidden="true" className="size-5" />
        </PortfolioButton>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="min-w-40 shadow-popover">
        <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
          {themes.map(({ value, label, Icon }) => (
            <DropdownMenuRadioItem
              key={value}
              value={value}
              className="min-h-control text-label-md text-on-surface focus:bg-surface-neutral-3 focus:text-on-surface"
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
