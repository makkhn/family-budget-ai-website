import { TiltCard } from "@/components/3d/tilt-card";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { servicesContent, servicesList } from "@/lib/site";

export function HomeServices() {
  return (
    <section id="services" className="pb-20 sm:pb-24">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow={servicesContent.eyebrow}
          title={servicesContent.title}
          description="Every system is designed around the actual job to be done, not around forcing your process into a generic template."
        />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {servicesList.map((service) => (
            <TiltCard
              key={service.number}
              className="rounded-[1.75rem] border border-white/10 bg-white/4 p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
                {service.number}
              </p>
              <h3 className="mt-4 font-display text-2xl font-semibold text-white">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-mute">
                {service.description}
              </p>
            </TiltCard>
          ))}
          <TiltCard className="rounded-[1.75rem] border border-dashed border-accent/35 bg-accent/[0.04] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">
              06
            </p>
            <h3 className="mt-4 font-display text-2xl font-semibold text-white">
              Ready to talk?
            </h3>
            <p className="mt-3 text-sm leading-7 text-mute">
              Tell us what you need and we will help shape the right build for it.
            </p>
            <div className="mt-6">
              <ButtonLink href="mailto:info@mydevstudio.co.uk">Enquire</ButtonLink>
            </div>
          </TiltCard>
        </div>
      </Container>
    </section>
  );
}
