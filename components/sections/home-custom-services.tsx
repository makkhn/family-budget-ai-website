import { TiltCard } from "@/components/3d/tilt-card";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { customContent, customFeatureList } from "@/lib/site";

export function HomeCustomServices() {
  return (
    <section id="custom" className="pb-20 sm:pb-24">
      <Container>
        <div className="section-frame aurora-subtle rounded-[2rem] border border-white/10 p-8 shadow-glow sm:p-10">
          {/* Background depth orbs */}
          <div className="orb-pulse pointer-events-none absolute -bottom-10 -left-10 h-52 w-52 rounded-full bg-accent/8 blur-3xl" />
          <div className="orb-pulse pointer-events-none absolute right-0 top-0 h-40 w-40 rounded-full bg-accent-strong/6 blur-2xl" style={{ animationDelay: "2.2s" }} />

          <div className="relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div className="space-y-5">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.38em] text-accent">
                {customContent.eyebrow}
              </p>
              <h2 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                <span className="text-accent-strong">{customContent.titleLead}</span>
                <span>{customContent.titleAccent}</span>
              </h2>
              <p className="max-w-2xl text-base leading-8 text-mute sm:text-lg">
                {customContent.sub}
              </p>
              <ButtonLink href="mailto:info@mydevstudio.co.uk">
                Start a project
              </ButtonLink>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {customFeatureList.map((feature) => (
                <TiltCard
                  key={feature}
                  maxTilt={5}
                  className="rounded-2xl border border-white/10 bg-slate-950/55 px-5 py-5 text-sm leading-7 text-white"
                >
                  {feature}
                </TiltCard>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
