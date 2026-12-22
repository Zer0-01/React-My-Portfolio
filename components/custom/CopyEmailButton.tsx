"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

import { PortfolioButton } from "@/components/custom/PortfolioButton";

const messages = {
  idle: "",
  copied: "Email address copied",
  failed: "Couldn't copy. Select the address above instead.",
};

/** Copies the address and confirms only when the clipboard accepted it. */
export function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<keyof typeof messages>("idle");

  useEffect(() => {
    if (status !== "copied") return;
    const timeout = setTimeout(() => setStatus("idle"), 4000);
    return () => clearTimeout(timeout);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <PortfolioButton type="button" variant="outline" onClick={copy}>
        {status === "copied" ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        Copy email address
      </PortfolioButton>
      <p role="status" className="text-body-sm text-muted-foreground">
        {messages[status]}
      </p>
    </div>
  );
}
