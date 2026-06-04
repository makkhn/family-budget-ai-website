import { TiltCard } from "@/components/3d/tilt-card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { outcomesContent, outcomesList } from "@/lib/site";

export function HomeProcess() {
  return (
    <section className="pb-20 sm:pb-24">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow={outcomesContent.eyebrow}
          title={outcomesContent.title}
          description="The goal is not just a nicer interface. It is business leverage: faster workflows, lower cost, and a tool that fits your operation properly."
        />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {outcomesList.map((outcome) => (
            <TiltCard
              key={outcome.metric}
              maxTilt={8}
              className="rounded-[1.75rem] border border-white/10 bg-white/4 p-6"
            >
              <p className="glow-text font-display text-4xl font-semibold text-white">
                {outcome.metric}
              </p>
              <p className="mt-3 text-sm font-semibold uppercase tracking-[0.28em] text-accent">
                {outcome.label}
              </p>
              <p className="mt-3 text-sm leading-7 text-mute">{outcome.sub}</p>
            </TiltCard>
          ))}
        </div>
      </Container>
    </section>
  );
}
