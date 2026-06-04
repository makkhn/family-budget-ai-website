import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { finalCtaContent } from "@/lib/site";

export function HomeCta() {
  return (
    <section className="pb-24 sm:pb-32">
      <Container>
        <div className="aurora-bg relative overflow-hidden rounded-[2rem] border border-white/10 p-8 shadow-glow sm:p-10">
          {/* Depth orbs — float independently for layered depth */}
          <div className="orb-pulse pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-accent/14 blur-3xl" />
          <div className="orb-pulse pointer-events-none absolute -bottom-12 -right-12 h-56 w-56 rounded-full bg-accent-strong/10 blur-3xl" style={{ animationDelay: "2s" }} />

          <p className="relative text-[0.72rem] font-semibold uppercase tracking-[0.38em] text-accent">
            {finalCtaContent.eyebrow}
          </p>
          <div className="relative mt-5 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <h2 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                {finalCtaContent.title}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-mute sm:text-lg">
                {finalCtaContent.copy}
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <ButtonLink href={finalCtaContent.primaryCta.href}>
                {finalCtaContent.primaryCta.label}
              </ButtonLink>
              <ButtonLink href={finalCtaContent.secondaryCta.href} variant="secondary">
                {finalCtaContent.secondaryCta.label}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
