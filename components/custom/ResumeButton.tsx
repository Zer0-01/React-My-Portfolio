import type { ComponentProps } from "react";
import { Download } from "lucide-react";

import { PortfolioButton } from "@/components/custom/PortfolioButton";
import { resume } from "@/data/profile";

type ResumeButtonProps = Pick<ComponentProps<typeof PortfolioButton>, "variant" | "size" | "className">;

/** DESIGN.md résumé action: a descriptive download link that names the file type and size. */
export function ResumeButton({ variant = "outline", ...props }: ResumeButtonProps) {
  return (
    <PortfolioButton asChild variant={variant} {...props}>
      <a href={resume.href} download={resume.downloadName}>
        <Download aria-hidden="true" />
        Download résumé <span className="font-normal">{`(${resume.fileLabel})`}</span>
      </a>
    </PortfolioButton>
  );
}
