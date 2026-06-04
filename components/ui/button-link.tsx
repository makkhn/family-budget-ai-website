import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
};

const variantClasses: Record<NonNullable<ButtonLinkProps["variant"]>, string> = {
  primary:
    "bg-[linear-gradient(135deg,rgba(0,214,255,1)_0%,rgba(124,238,255,0.86)_100%)] text-slate-950 shadow-[0_18px_45px_rgba(0,214,255,0.2)] hover:shadow-[0_20px_55px_rgba(0,214,255,0.32)]",
  secondary:
    "border border-white/12 bg-white/6 text-white hover:border-accent/40 hover:bg-white/10",
  ghost:
    "text-mute hover:text-white",
};

export function ButtonLink({
  href,
  children,
  className,
  variant = "primary",
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold tracking-[0.18em] uppercase transition duration-200",
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}

