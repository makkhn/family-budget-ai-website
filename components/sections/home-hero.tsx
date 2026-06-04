import Image from "next/image";

import { HeroCanvas } from "@/components/3d/hero-canvas";
import { TiltCard } from "@/components/3d/tilt-card";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { heroContent } from "@/lib/site";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      {/* Three.js particle canvas — async/code-split, skipped on mobile & reduced-motion */}
      <HeroCanvas />

      {/* Bottom fade blends into next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />

      <Container className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div className="space-y-8 animate-fade-in-up">
          <div className="space-y-5">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.38em] text-accent">
              {heroContent.eyebrow}
            </p>
            <h1 className="headline-balance font-display text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
              <span className="block">{heroContent.titleLine1}</span>
              <span className="block text-accent-strong">{heroContent.titleLine2}</span>
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-mute">
              {heroContent.sub}
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row">
            <ButtonLink href={heroContent.primaryCta.href}>
              {heroContent.primaryCta.label}
            </ButtonLink>
            <ButtonLink href={heroContent.secondaryCta.href} variant="secondary">
              {heroContent.secondaryCta.label}
            </ButtonLink>
          </div>
        </div>

        <TiltCard
          maxTilt={5}
          className="section-frame rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-glow animate-fade-in delay-200"
        >
          <div className="absolute inset-x-6 top-6 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-accent">
                Productized delivery
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-white">
                AI systems that feel premium on day one.
              </h2>
            </div>
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-slate-950/70">
              <Image
                src="/images/mydevstudio-icon.jpg"
                alt="mydevstudio"
                fill
                className="object-cover"
                sizes="64px"
                priority
                unoptimized
              />
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-slate-950/55 p-5">
              <p className="text-xs uppercase tracking-[0.28em] text-accent-strong">
                Automation
              </p>
              <p className="mt-3 text-sm leading-7 text-mute">
                Purpose-built tools that replace repetitive work and create
                leverage across your business.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-slate-950/55 p-5">
              <p className="text-xs uppercase tracking-[0.28em] text-accent-strong">
                Delivery
              </p>
              <p className="mt-3 text-sm leading-7 text-mute">
                From concept through shipped product, with the commercial layer
                and infrastructure handled properly.
              </p>
            </div>
          </div>
        </TiltCard>
      </Container>
    </section>
  );
}
