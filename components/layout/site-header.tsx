import Image from "next/image";
import Link from "next/link";

import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { brandName, navigation, primaryCtaHref, primaryCtaLabel } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-background/72 backdrop-blur-xl">
      <Container className="flex items-center justify-between gap-6 py-4 sm:py-5">
        <Link
          href="/"
          className="inline-flex items-center gap-3.5 font-display text-lg font-semibold uppercase tracking-[0.32em] text-white transition hover:text-accent-strong"
        >
          <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-slate-950/70 shadow-[0_14px_35px_rgba(0,214,255,0.16)]">
            <Image
              src="/images/family-budget-ai/icon-512.png"
              alt=""
              fill
              className="object-cover"
              sizes="48px"
              priority
              unoptimized
            />
          </span>
          <span>{brandName}</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-mute md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <ButtonLink href={primaryCtaHref} className="px-4 py-2.5">
          {primaryCtaLabel}
        </ButtonLink>
      </Container>
    </header>
  );
}
