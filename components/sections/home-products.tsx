import Image from "next/image";

import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { familyBudgetAiProduct, productsContent } from "@/lib/site";

export function HomeProducts() {
  return (
    <section id="products" className="pb-20 sm:pb-24">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow={productsContent.eyebrow}
          title={productsContent.title}
          description={productsContent.lead}
        />
        <article className="rounded-[1.85rem] border border-accent/20 bg-accent/8 p-6">
          <div className="flex flex-wrap items-start gap-4">
            <Image
              src={familyBudgetAiProduct.icon}
              alt=""
              width={56}
              height={56}
              className="h-14 w-14 rounded-[1rem] shadow-[0_14px_30px_rgba(0,0,0,0.24)]"
              unoptimized
            />
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
                {familyBudgetAiProduct.category}
              </p>
              <h3 className="mt-3 font-display text-3xl font-semibold text-white">
                {familyBudgetAiProduct.title}
              </h3>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.22em] text-white/65">
                {familyBudgetAiProduct.subtitle}
              </p>
              <p className="mt-5 text-sm leading-7 text-mute">
                {familyBudgetAiProduct.summary}
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <ButtonLink href={familyBudgetAiProduct.detailHref}>View app</ButtonLink>
                <ButtonLink href={familyBudgetAiProduct.articleHref} variant="secondary">
                  Read the story
                </ButtonLink>
              </div>
            </div>
          </div>
        </article>
      </Container>
    </section>
  );
}
