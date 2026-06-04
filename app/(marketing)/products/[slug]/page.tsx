import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { projectPages, type ProjectPage } from "@/lib/site";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

const panelClass =
  "section-frame overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 shadow-glow sm:p-10";
const eyebrowClass =
  "text-[0.72rem] font-semibold uppercase tracking-[0.38em] text-accent";
const titleClass =
  "font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl";
const bodyClass = "max-w-3xl text-base leading-8 text-mute sm:text-lg";

const accentClasses: Record<ProjectPage["accent"], string> = {
  default: "border-white/10 bg-white/[0.04]",
  gold: "border-amber-300/20 bg-amber-500/[0.07]",
  cyan: "border-accent/20 bg-accent/[0.07]",
};

const familyBudgetPromoFeatures = [
  {
    eyebrow: "Receipt Scanning",
    title: "Scan receipts instead of typing every shop.",
    body: "Snap a receipt and let Family Budget AI help turn it into organised spending, so the weekly food shop, school run extras, and little card payments do not vanish into guesswork.",
    points: ["Merchant, amount, section, and date", "Review before saving"],
    image: {
      src: "/images/family-budget-ai/promo/receipt-scanner.jpeg",
      alt: "Family Budget AI receipt scanner review screen",
      width: 360,
      height: 738,
    },
  },
  {
    eyebrow: "What-if AI Planner",
    title: "Ask what changes if income or bills move.",
    body: "Plan Ahead helps you test real family scenarios: a bonus, a tighter month, a bill increase, or whether there is room for a day out before payday.",
    points: ["Projected month-end view", "Safe-to-spend guidance"],
    image: {
      src: "/images/family-budget-ai/promo/what-if-planner.png",
      alt: "Family Budget AI what-if planner screen",
      width: 646,
      height: 1400,
    },
  },
  {
    eyebrow: "Languages & Currencies",
    title: "Built for households wherever they are.",
    body: "Language and currency options make the app easier to adapt for different families, countries, and shared households without rebuilding your budget from scratch.",
    points: ["Language selection", "Currency setup"],
    image: {
      src: "/images/family-budget-ai/promo/language-currency.png",
      alt: "Family Budget AI language and currency settings screen",
      width: 646,
      height: 1400,
    },
  },
] as const;

const familyBudgetStoreBadges = [
  {
    label: "Apple App Store",
    src: "/images/family-budget-ai/store-badges/app-store.svg",
    width: 135,
    height: 40,
  },
  {
    label: "Google Play",
    src: "/images/family-budget-ai/store-badges/google-play.png",
    width: 646,
    height: 250,
  },
  {
    label: "Amazon Appstore",
    src: "/images/family-budget-ai/store-badges/amazon-appstore.svg",
    width: 697,
    height: 210,
  },
  {
    label: "Huawei AppGallery",
    src: "/images/family-budget-ai/store-badges/huawei-appgallery.svg",
    width: 564,
    height: 168,
  },
] as const;

const familyBudgetDashboardImage = {
  src: "/images/family-budget-ai/app-store/01-home-6.9.png",
  alt: "Family Budget AI household dashboard app screen",
  width: 1320,
  height: 2868,
} as const;

function findProject(slug: string) {
  return projectPages.find((project) => project.slug === slug);
}

export function generateStaticParams() {
  return projectPages.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);

  if (!project) {
    return {};
  }

  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: `/products/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | Family Budget AI`,
      description: project.summary,
      url: `/products/${project.slug}`,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = findProject(slug);

  if (!project) {
    notFound();
  }

  const isFamilyBudgetPage = project.slug === "family-budget-ai";
  const heroPanelClass = isFamilyBudgetPage
    ? "section-frame overflow-hidden rounded-[2rem] border border-pink-200/40 bg-[linear-gradient(135deg,#fff7fb_0%,#f5f8ff_58%,#fffdf8_100%)] p-8 shadow-glow sm:p-10"
    : `${panelClass} ${accentClasses[project.accent]}`;
  const heroTextClass = isFamilyBudgetPage ? "text-[#34263d]" : "text-white";
  const heroBodyClass = isFamilyBudgetPage
    ? "max-w-3xl text-base leading-8 text-[#6f6075] sm:text-lg"
    : bodyClass;

  return (
    <div className="pb-20 pt-14 sm:pb-24 sm:pt-20">
      <Container className="max-w-[88rem] space-y-10 sm:space-y-12">
        <section className={heroPanelClass}>
          <div className="max-w-4xl space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <p className={eyebrowClass}>{project.category}</p>
              <span
                className={[
                  "rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.22em]",
                  isFamilyBudgetPage
                    ? "border border-pink-200 bg-white/70 text-[#806074]"
                    : "border border-white/10 bg-slate-950/45 text-white/70",
                ].join(" ")}
              >
                {project.status}
              </span>
            </div>
            <p className="text-lg font-semibold text-accent-strong sm:text-xl">
              {project.subtitle}
            </p>
            <h1
              className={[
                "font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[4.1rem] lg:leading-[1.05]",
                heroTextClass,
              ].join(" ")}
            >
              {project.title}
            </h1>
            <p className={heroBodyClass}>{project.summary}</p>
            <div className="flex flex-wrap items-center gap-4">
              <ButtonLink href={project.primaryCta.href}>
                {project.primaryCta.label}
              </ButtonLink>
              <ButtonLink
                href={project.secondaryCta.href}
                variant="secondary"
                className={
                  isFamilyBudgetPage
                    ? "border-pink-200 bg-white/80 !text-[#8d4f74] hover:border-pink-300 hover:bg-white hover:!text-[#34263d]"
                    : undefined
                }
              >
                {project.secondaryCta.label}
              </ButtonLink>
              {project.pricing ? (
                <span className="rounded-full border border-accent/25 bg-accent/[0.08] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-accent-strong">
                  {project.pricing}
                </span>
              ) : null}
            </div>
          </div>

          {project.heroImage ? (
            <div
              className={[
                "mt-10 overflow-hidden rounded-[1.7rem] border p-3",
                isFamilyBudgetPage
                  ? "border-pink-200/70 bg-white/70"
                  : "border-white/10 bg-slate-950/50",
              ].join(" ")}
            >
              <div
                className={[
                  "relative overflow-hidden rounded-[1.2rem] border border-white/10",
                  isFamilyBudgetPage ? "aspect-[3/2]" : "aspect-[1024/500]",
                ].join(" ")}
              >
                <Image
                  src={project.heroImage}
                  alt={`${project.title} app store feature graphic`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 88rem"
                  className="object-cover"
                  unoptimized
                />
              </div>
            </div>
          ) : null}

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.outcomes.map((outcome) => (
              <div
                key={outcome}
                className={[
                  "rounded-[1.5rem] border px-5 py-5 text-sm leading-7",
                  isFamilyBudgetPage
                    ? "border-pink-200/70 bg-white/70 text-[#5f5366]"
                    : "border-white/10 bg-slate-950/45 text-white/82",
                ].join(" ")}
              >
                {outcome}
              </div>
            ))}
          </div>
        </section>

        {isFamilyBudgetPage ? (
          <>
            <section className="rounded-[2rem] border border-pink-200/50 bg-[linear-gradient(135deg,#fff7fb_0%,#f6fbff_100%)] p-8 shadow-glow sm:p-10">
              <div className="max-w-3xl space-y-4">
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.38em] text-[#b46f93]">
                  Built For Busy Households
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-[#34263d] sm:text-4xl">
                  The small features that make family budgeting easier to keep
                  up with.
                </h2>
                <p className="max-w-3xl text-base leading-8 text-[#6f6075] sm:text-lg">
                  Family Budget AI is designed around the moments where real
                  budgets usually fall apart: forgotten receipts, changing
                  income, different currencies, and families who need a shared
                  plan without more admin.
                </p>
              </div>
              <div className="mt-8 space-y-5">
                {familyBudgetPromoFeatures.map((feature, index) => {
                  const imageFirst = index % 2 === 1;

                  return (
                    <article
                      key={feature.title}
                      className="overflow-hidden rounded-[1.65rem] border border-pink-200/70 bg-white shadow-[0_22px_70px_rgba(107,78,112,0.1)]"
                    >
                      <div className="grid gap-0 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
                        <div
                          className={[
                            "relative min-h-[24rem] overflow-hidden bg-[linear-gradient(135deg,#fcebf3_0%,#eef9fb_100%)] p-5",
                            imageFirst ? "lg:order-1" : "lg:order-2",
                          ].join(" ")}
                        >
                          <div
                            className="relative mx-auto max-h-[30rem] max-w-[15rem] overflow-hidden rounded-[1.2rem] bg-white shadow-[0_22px_60px_rgba(107,78,112,0.2)]"
                            style={{
                              aspectRatio: `${feature.image.width} / ${feature.image.height}`,
                            }}
                          >
                            <Image
                              src={feature.image.src}
                              alt={feature.image.alt}
                              fill
                              sizes="(max-width: 1024px) 72vw, 15rem"
                              className="object-cover"
                              unoptimized
                            />
                          </div>
                          <div className="absolute bottom-5 left-5 right-5 rounded-[1.1rem] border border-white/75 bg-white/86 px-4 py-3 shadow-[0_16px_40px_rgba(107,78,112,0.12)] backdrop-blur">
                            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#b46f93]">
                              {feature.eyebrow}
                            </p>
                          </div>
                        </div>

                        <div
                          className={[
                            "flex flex-col justify-center px-6 py-8 sm:px-8 lg:px-10",
                            imageFirst ? "lg:order-2" : "lg:order-1",
                          ].join(" ")}
                        >
                          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#b46f93]">
                            Feature Highlight
                          </p>
                          <h3 className="mt-4 font-display text-3xl font-semibold leading-tight text-[#34263d] sm:text-4xl">
                            {feature.title}
                          </h3>
                          <p className="mt-4 text-base leading-8 text-[#756778]">
                            {feature.body}
                          </p>
                          <div className="mt-6 flex flex-wrap gap-2">
                            {feature.points.map((point) => (
                              <span
                                key={point}
                                className="rounded-full border border-pink-200/80 bg-[#fff7fb] px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#8d4f74]"
                              >
                                {point}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className="mt-8 rounded-[1.5rem] border border-pink-200/70 bg-white/75 px-5 py-6 text-[#433747] shadow-[0_18px_50px_rgba(107,78,112,0.08)] sm:px-7">
                <p className="text-lg leading-9">
                  Use it for the weekly shop, bills, school costs, clubs,
                  savings pots, shared income, and the little what-if questions
                  that decide whether the month feels calm or chaotic.
                </p>
              </div>
            </section>

            {project.promoVideo ? (
              <section className="rounded-[2rem] border border-pink-200/50 bg-white p-8 shadow-glow sm:p-10">
                <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
                  <div className="space-y-5">
                    <p className="text-[0.72rem] font-semibold uppercase tracking-[0.38em] text-[#b46f93]">
                      Walkthrough
                    </p>
                    <h2 className="font-display text-3xl font-semibold tracking-tight text-[#34263d] sm:text-4xl">
                      Watch Family Budget AI in action.
                    </h2>
                    <p className="max-w-3xl text-base leading-8 text-[#6f6075] sm:text-lg">
                      A quick look at the live app flow, from the household
                      dashboard through the everyday planning tools that keep
                      the month easier to understand.
                    </p>
                  </div>
                  <div className="overflow-hidden rounded-[1.75rem] border border-pink-200/70 bg-[#fff7fb] p-3 shadow-[0_22px_70px_rgba(107,78,112,0.12)]">
                    <video
                      className="max-h-[42rem] w-full rounded-[1.25rem] bg-black object-contain"
                      src={project.promoVideo}
                      controls
                      playsInline
                      preload="metadata"
                    />
                  </div>
                </div>
              </section>
            ) : null}

            {project.storeListings ? (
              <section id="stores" className="scroll-mt-28 rounded-[2rem] border border-pink-200/50 bg-white p-8 shadow-glow sm:p-10">
                <div className="max-w-3xl space-y-4">
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.38em] text-[#b46f93]">
                    App Stores
                  </p>
                  <h2 className="font-display text-3xl font-semibold tracking-tight text-[#34263d] sm:text-4xl">
                    Available where families already download apps.
                  </h2>
                  <p className="max-w-3xl text-base leading-8 text-[#6f6075] sm:text-lg">
                    Open the store listing that fits your device, with the same
                    one-off purchase approach explained in the founder story.
                  </p>
                </div>
                <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                  {familyBudgetStoreBadges.map((badge) => {
                    const store = project.storeListings?.find(
                      (listing) => listing.label === badge.label,
                    );

                    if (!store?.href) {
                      return null;
                    }

                    return (
                    <a
                      key={store.label}
                      href={store.href}
                      aria-label={store.label}
                      className="flex min-h-44 flex-col items-center justify-center rounded-[1.4rem] border border-pink-200/70 bg-[#fff7fb] px-5 py-6 text-center transition hover:-translate-y-0.5 hover:bg-white"
                    >
                      <div className="flex h-20 w-full items-center justify-center">
                        <Image
                          src={badge.src}
                          alt={store.label}
                          width={badge.width}
                          height={badge.height}
                          className="max-h-16 w-auto max-w-full object-contain"
                          unoptimized
                        />
                      </div>
                      <h3 className="mt-5 font-display text-xl font-semibold leading-tight text-[#34263d]">
                        {store.title}
                      </h3>
                    </a>
                    );
                  })}
                </div>
              </section>
            ) : null}

            <section className="overflow-hidden rounded-[2rem] border border-pink-200/50 bg-[linear-gradient(135deg,#fff7fb_0%,#ffffff_54%,#f6fbff_100%)] p-8 shadow-glow sm:p-10">
              <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
                <div className="space-y-5">
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.38em] text-[#b46f93]">
                    App Preview
                  </p>
                  <h2 className="font-display text-3xl font-semibold tracking-tight text-[#34263d] sm:text-4xl">
                    One calm view for the month ahead.
                  </h2>
                  <p className="max-w-3xl text-base leading-8 text-[#6f6075] sm:text-lg">
                    The dashboard keeps the moving parts of family money in one
                    place: what has been spent, what is still coming up, and
                    whether the household is on track before payday.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <ButtonLink href={project.secondaryCta.href}>
                      {project.secondaryCta.label}
                    </ButtonLink>
                    <ButtonLink
                      href={project.primaryCta.href}
                      variant="secondary"
                      className="border-pink-200 bg-white/80 !text-[#8d4f74] hover:border-pink-300 hover:bg-white hover:!text-[#34263d]"
                    >
                      {project.primaryCta.label}
                    </ButtonLink>
                  </div>
                </div>

                <div className="flex justify-center lg:justify-end">
                  <div className="overflow-hidden rounded-[1.75rem] border border-pink-200/70 bg-white/78 p-3 shadow-[0_24px_70px_rgba(107,78,112,0.16)]">
                    <div
                      className="relative max-h-[34rem] w-[min(18rem,72vw)] overflow-hidden rounded-[1.25rem] bg-[#fff7fb]"
                      style={{
                        aspectRatio: `${familyBudgetDashboardImage.width} / ${familyBudgetDashboardImage.height}`,
                      }}
                    >
                      <Image
                        src={familyBudgetDashboardImage.src}
                        alt={familyBudgetDashboardImage.alt}
                        fill
                        sizes="(max-width: 1024px) 72vw, 18rem"
                        className="object-contain"
                        unoptimized
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        ) : null}

        {"appStoreReady" in project &&
        project.appStoreReady &&
        !isFamilyBudgetPage ? (
          <section className={panelClass}>
            <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <div className="space-y-4">
                <p className={eyebrowClass}>App Store Promotion</p>
                <h2 className={titleClass}>Built to be posted, shared, and downloaded.</h2>
                <p className={bodyClass}>
                  Family Budget AI is a one-off purchase for households that
                  want shared money planning without subscriptions, adverts, or
                  constant upgrade prompts.
                </p>
                {project.articleHref ? (
                  <ButtonLink href={project.articleHref} variant="secondary">
                    Read the founder story
                  </ButtonLink>
                ) : null}
              </div>
              {project.promoVideo ? (
                <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/45 p-3">
                  <video
                    className="aspect-[886/1920] max-h-[34rem] w-full rounded-[1.1rem] object-cover"
                    src={project.promoVideo}
                    controls
                    muted
                    playsInline
                    preload="metadata"
                  />
                </div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2">
                  {["App Store badge area", "Google Play badge area"].map(
                    (label) => (
                      <div
                        key={label}
                        className="rounded-[1.5rem] border border-white/10 bg-slate-950/45 px-6 py-8 text-center text-sm font-semibold uppercase tracking-[0.22em] text-white/58"
                      >
                        {label}
                      </div>
                    ),
                  )}
                </div>
              )}
            </div>
          </section>
        ) : null}

        {project.screenshots && !isFamilyBudgetPage ? (
          <section className={panelClass}>
            <div className="space-y-4">
              <p className={eyebrowClass}>Store Screenshots</p>
              <h2 className={titleClass}>Screenshots built for the App Store.</h2>
              <p className={bodyClass}>
                These are the polished Apple App Store screenshots from the
                release asset folder, with the old desktop captures removed.
              </p>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {project.screenshots.map((screenshot) => (
                <div
                  key={screenshot.src}
                  className="overflow-hidden rounded-[1.35rem] border border-white/10 bg-slate-950/45 p-2"
                >
                  <div
                    className="relative overflow-hidden rounded-[1rem] bg-black/20"
                    style={{
                      aspectRatio: `${screenshot.width} / ${screenshot.height}`,
                    }}
                  >
                    <Image
                      src={screenshot.src}
                      alt={screenshot.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain"
                      unoptimized
                    />
                  </div>
                  {screenshot.caption ? (
                    <p className="px-2 pb-3 pt-4 text-sm leading-7 text-white/70">
                      {screenshot.caption}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {!isFamilyBudgetPage ? (
          <>
            <section className={panelClass}>
              <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
                <div className="space-y-4">
                  <p className={eyebrowClass}>Project Detail</p>
                  <h2 className={titleClass}>{project.availability}</h2>
                  <p className={bodyClass}>
                    Built as a focused Family Budget AI product,
                    this page gives the build room for detail beyond the
                    homepage overview.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-slate-950/45 px-3 py-1.5 text-xs uppercase tracking-[0.22em] text-mute"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {project.promoSections.map((section) => (
                    <article
                      key={section.title}
                      className="rounded-[1.5rem] border border-white/10 bg-slate-950/45 px-6 py-6"
                    >
                      <h3 className="font-display text-2xl font-semibold text-white">
                        {section.title}
                      </h3>
                      <p className="mt-4 text-sm leading-7 text-white/76">
                        {section.body}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <section className={panelClass}>
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="space-y-3">
                  <p className={eyebrowClass}>Next Step</p>
                  <h2 className={titleClass}>{project.primaryCta.label}</h2>
                  <p className={bodyClass}>
                    Continue into the dedicated product page, enquiry route, or
                    project detail that best fits this build.
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-4">
                  <ButtonLink href={project.primaryCta.href}>
                    {project.primaryCta.label}
                  </ButtonLink>
                  <ButtonLink href="/#products" variant="secondary">
                    Back to work
                  </ButtonLink>
                </div>
              </div>
            </section>
          </>
        ) : null}
      </Container>
    </div>
  );
}
