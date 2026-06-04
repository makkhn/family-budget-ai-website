import Link from "next/link";

import { Container } from "@/components/ui/container";
import {
  footerBrandStatement,
  footerColumns,
  footerCommercialLine,
  footerContactLinks,
  footerMeta,
} from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 pb-12 pt-16">
      <Container className="space-y-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.38em] text-accent">
              Family Budget AI
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-white">
              {footerBrandStatement}
            </h2>
            <p className="max-w-xl text-base leading-8 text-mute">
              {footerCommercialLine}
            </p>
            <div className="flex flex-wrap gap-4 text-sm text-mute">
              {footerContactLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="transition hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            {footerColumns.map((column) => (
              <div key={column.title} className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-[0.24em] text-white">
                  {column.title}
                </h3>
                <div className="space-y-3 text-sm text-mute">
                  {column.links.map((link) => (
                    <Link
                      key={link.href + link.label}
                      href={link.href}
                      className="block transition hover:text-white"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-mute sm:flex-row sm:items-center sm:justify-between">
          <p>{footerMeta.copyright}</p>
          <p>{footerMeta.domain}</p>
        </div>
      </Container>
    </footer>
  );
}
