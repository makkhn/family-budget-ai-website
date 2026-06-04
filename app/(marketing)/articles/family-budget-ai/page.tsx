import type { Metadata } from "next";
import Image from "next/image";

import { Container } from "@/components/ui/container";

const articleTitle =
  "The no-subscription solution: why I built my own family budget app";

const appleStoreHref =
  "https://apps.apple.com/gb/app/family-budget-ai-tracker/id6763935731";

const articleImageGroups = [
  {
    caption: "A calm first look at the household dashboard.",
    images: [
      {
        src: "/images/family-budget-ai/app-store/01-home-6.9.png",
        alt: "Family Budget AI home screen app store screenshot",
        width: 1320,
        height: 2868,
      },
    ],
  },
  {
    caption: "Family setup and shared income planning.",
    images: [
      {
        src: "/images/family-budget-ai/app-store/09-family-settings-6.5.png",
        alt: "Family Budget AI family setup app store screenshot",
        width: 1242,
        height: 2688,
      },
      {
        src: "/images/family-budget-ai/app-store/02-income-6.5.png",
        alt: "Family Budget AI income app store screenshot",
        width: 1242,
        height: 2688,
      },
    ],
  },
  {
    caption: "Personalising the app and savings pots for everyday goals.",
    images: [
      {
        src: "/images/family-budget-ai/app-store/07-theme-customization-6.5.png",
        alt: "Family Budget AI theme customisation app store screenshot",
        width: 1242,
        height: 2688,
      },
      {
        src: "/images/family-budget-ai/app-store/04-pots-6.5.png",
        alt: "Family Budget AI savings pots app store screenshot",
        width: 1242,
        height: 2688,
      },
    ],
  },
  {
    caption: "Shared household budgeting without clutter or constant prompts.",
    images: [
      {
        src: "/images/family-budget-ai/app-store/10-partner-sync-6.5.png",
        alt: "Family Budget AI partner sync app store screenshot",
        width: 1242,
        height: 2688,
      },
      {
        src: "/images/family-budget-ai/app-store/03-sync-reminders-6.5.png",
        alt: "Family Budget AI sync reminders app store screenshot",
        width: 1242,
        height: 2688,
      },
    ],
  },
] as const;

const storeListings = [
  {
    label: "Apple App Store",
    title: "Family Budget AI Tracker",
    href: appleStoreHref,
    cta: "Download on the App Store",
  },
  {
    label: "Google Play",
    title: "Family Budget AI",
    href: "https://play.google.com/store/apps/details?id=uk.co.mydevstudio.familybudgetai",
    cta: "Get it on Google Play",
  },
  {
    label: "Amazon Appstore",
    title: "Family Budget AI",
    href: "https://www.amazon.com/gp/mas/dl/android?p=uk.co.mydevstudio.familybudgetai.amazon",
    cta: "Open Amazon listing",
  },
  {
    label: "Huawei AppGallery",
    title: "Family Budget AI",
    href: "https://appgallery.huawei.com/search/Family%20Budget%20AI",
    cta: "Open Huawei listing",
  },
] as const;

const storeBadges = [
  {
    label: "Download on the App Store",
    href: storeListings[0].href,
    src: "/images/family-budget-ai/store-badges/app-store.svg",
    width: 135,
    height: 40,
  },
  {
    label: "Get it on Google Play",
    href: storeListings[1].href,
    src: "/images/family-budget-ai/store-badges/google-play.png",
    width: 646,
    height: 250,
  },
  {
    label: "Available at Amazon Appstore",
    href: storeListings[2].href,
    src: "/images/family-budget-ai/store-badges/amazon-appstore.svg",
    width: 697,
    height: 210,
  },
  {
    label: "Huawei AppGallery",
    href: storeListings[3].href,
    src: "/images/family-budget-ai/store-badges/huawei-appgallery.svg",
    width: 564,
    height: 168,
  },
] as const;

const heroImage = articleImageGroups[0].images[0];

const promoFeatures = [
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

export const metadata: Metadata = {
  title: articleTitle,
  description:
    "A founder story about building Family Budget AI as a one-off purchase for real family budgeting, without subscriptions, ads, or constant upsells.",
  alternates: {
    canonical: "/articles/family-budget-ai",
  },
  openGraph: {
    title: articleTitle,
    description:
      "Why Family Budget AI was built for busy families who want calmer budgeting without subscriptions, ads, or constant upgrade prompts.",
    images: [
      {
        url: "/images/family-budget-ai/feature-graphic.png",
        width: 1024,
        height: 500,
        alt: "Family Budget AI feature graphic",
      },
    ],
  },
};

function ArticleImageGroup({
  group,
}: {
  group: (typeof articleImageGroups)[number];
}) {
  return (
    <figure className="my-10 overflow-hidden rounded-[1.75rem] border border-pink-200/70 bg-white p-3 shadow-[0_22px_70px_rgba(107,78,112,0.14)] sm:my-12">
      <div className={group.images.length > 1 ? "grid gap-3 sm:grid-cols-2" : ""}>
        {group.images.map((image) => (
          <div
            key={image.src}
            className="relative mx-auto max-h-[44rem] w-full max-w-sm overflow-hidden rounded-[1.25rem] bg-[#fff7fb]"
            style={{ aspectRatio: `${image.width} / ${image.height}` }}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes={
                group.images.length > 1
                  ? "(max-width: 640px) 88vw, 20rem"
                  : "(max-width: 640px) 88vw, 26rem"
              }
              className="object-contain"
              unoptimized
            />
          </div>
        ))}
      </div>
      <figcaption className="px-2 pt-4 text-center text-sm italic leading-7 text-[#806f84]">
        {group.caption}
      </figcaption>
    </figure>
  );
}

function StoreBadges() {
  return (
    <div className="grid max-w-xl grid-cols-2 gap-3 sm:gap-4">
      {storeBadges.map((badge) => (
        <a
          key={badge.label}
          href={badge.href}
          aria-label={badge.label}
          className="flex h-16 items-center justify-center rounded-[0.85rem] bg-white px-4 shadow-[0_12px_28px_rgba(52,38,61,0.14)] transition hover:-translate-y-0.5 sm:h-[4.5rem]"
        >
          <Image
            src={badge.src}
            alt={badge.label}
            width={badge.width}
            height={badge.height}
            className="h-11 w-[10rem] object-contain sm:h-12 sm:w-[11rem]"
            unoptimized
          />
        </a>
      ))}
    </div>
  );
}

export default function FamilyBudgetAiArticlePage() {
  return (
    <div className="pb-20 pt-10 sm:pb-24 sm:pt-16">
      <Container className="max-w-[76rem]">
        <article className="overflow-hidden rounded-[2rem] border border-pink-200/50 bg-[linear-gradient(180deg,#fff8fb_0%,#ffffff_34%,#f8fbff_100%)] shadow-glow">
          <div className="grid gap-8 border-b border-pink-100 px-6 py-8 sm:px-10 sm:py-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
            <div className="pt-8 sm:pt-10 lg:pt-16">
              <p className="text-[0.72rem] font-semibold uppercase tracking-[0.38em] text-[#b46f93]">
                Family Budget AI
              </p>
              <h1 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-[#34263d] sm:text-5xl lg:text-[4.2rem] lg:leading-[1.05]">
                The no-subscription solution: why I built my own family budget
                app.
              </h1>
              <p className="mt-10 font-display text-2xl font-semibold leading-tight text-[#b46f93] sm:text-3xl">
                No-subscription budget tracker for families.
              </p>
            </div>

            <div className="overflow-hidden rounded-[1.7rem] border border-pink-200/70 bg-white p-3 shadow-[0_22px_70px_rgba(107,78,112,0.12)]">
              <div
                className="relative mx-auto max-h-[42rem] max-w-sm overflow-hidden rounded-[1.2rem] bg-[#fff7fb]"
                style={{ aspectRatio: `${heroImage.width} / ${heroImage.height}` }}
              >
                <Image
                  src={heroImage.src}
                  alt={heroImage.alt}
                  fill
                  sizes="(max-width: 1024px) 88vw, 24rem"
                  className="object-contain"
                  unoptimized
                  priority
                />
              </div>
            </div>
          </div>

          <div className="mx-auto max-w-3xl px-6 pb-10 pt-6 sm:px-10 sm:pb-14 sm:pt-8">
            <div className="space-y-6 text-lg leading-9 text-[#433747]">
              <p>
                I was stuck between pretty notebooks that I never used and apps
                that charged me pro subscriptions. So I created a tool that
                works for real families.
              </p>
              <p>
                As a mum of two, trying to track my family&apos;s spending has
                been a real task. I&apos;ve tried through the countless
                notebooks and apps. I usually delete the apps almost immediately
                because of the constant ads or pro upgrades.
              </p>
              <p>
                Honestly, the irony wasn&apos;t lost on me. I was searching for
                a tracker just to get a handle on all the tiny subscriptions
                draining my account. I wanted to know exactly what was coming
                out and when, because even a £1.59 Google charge adds up when
                you aren&apos;t looking.
              </p>
              <p>
                That was the light-bulb moment. I stopped looking for the
                perfect budget tracker and decided to build one around how our
                family actually manages money. That was the birth of Family
                Budget AI, designed specifically to
                suit our family&apos;s needs and track our spending.
              </p>
              <p>
                As I started using it, I kept adding new sections. But once the
                novelty of a new tool wore off, just like it did with those
                pretty notebooks now hidden away in my drawers, reality set in.
                I was in the bustle of busy family life. Did I really have the
                time to manually input a receipt from Aldi after the school run
                while trying to get dinner on the table? No, I didn&apos;t.
              </p>
            </div>

            <ArticleImageGroup group={articleImageGroups[1]} />

            <div className="space-y-6 text-lg leading-9 text-[#433747]">
              <p>
                That&apos;s when I realised that if I could just scan my
                receipts and let the app handle the data entry, life would be
                much easier. I added a receipt scanning feature to input and
                automate the expense into the correct sections, with the option
                to add your own API key if you&apos;re into the tech side of
                things.
              </p>
              <p>
                Over a few months, I kept tweaking it until it fit our lives
                perfectly. Then I took it a step further with a Plan Ahead
                feature. It uses AI to predict different scenarios: if my income
                increases or I get a bonus, I can see if we can afford a family
                day out. If income drops, it shows me exactly how much I need to
                cut back daily to ensure the bills are met. It&apos;s an
                incredibly handy tool.
              </p>
            </div>

            <ArticleImageGroup group={articleImageGroups[2]} />

            <div className="space-y-6 text-lg leading-9 text-[#433747]">
              <p>
                After showing off my accomplishment to my nearest and dearest, I
                started tweaking the app to suit their needs too. After
                receiving positive feedback, I thought: why not put this out
                there for everyone?
              </p>
              <p>
                After comparing my app with other similar ones, I noticed they
                all relied on monthly subscriptions or free plans with in-app
                purchases. I realised the ones who truly need to budget are
                people like myself, who dislike upselling, hidden fees, and
                monthly subscriptions. We live in a time where even printers
                have subscriptions. What is that about?
              </p>
              <p>
                After building this app myself, I finally understand why
                companies charge so much. It isn&apos;t an overnight job. It
                takes a massive amount of time and effort to get every detail
                right, especially when you throw in work and kids. But I was
                adamant I was going to complete this app.
              </p>
            </div>

            <ArticleImageGroup group={articleImageGroups[3]} />

            <div className="space-y-6 text-lg leading-9 text-[#433747]">
              <p>
                With that said, I stayed true to my original mindset: this
                should be affordable. I&apos;ve set it as a one-off lifetime
                purchase. No upselling, no in-app purchases, and absolutely no
                ads. Even Netflix has ads now.
              </p>
              <p>
                With Family Budget AI, you can track your household in peace. If
                you like it, your partner can even sync their app with yours so
                you can track and scan receipts together. It also comes with
                many languages and currency features, so no matter where you are
                in the world, you can easily adapt it to suit your needs.
              </p>
              <p>I hope it brings your family the same clarity it brought mine.</p>
              <div id="stores" className="scroll-mt-28 pt-2">
                <StoreBadges />
              </div>
            </div>
          </div>

          <section className="border-t border-pink-100 bg-white px-6 py-10 sm:px-10 sm:py-12">
            <div className="mx-auto max-w-4xl space-y-6">
              <div className="max-w-2xl space-y-4">
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.38em] text-[#b46f93]">
                  Walkthrough
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-[#34263d] sm:text-4xl">
                  Watch Family Budget AI in action.
                </h2>
              </div>
              <div className="overflow-hidden rounded-[1.75rem] border border-pink-200/70 bg-[#fff7fb] p-3 shadow-[0_22px_70px_rgba(107,78,112,0.12)]">
                <video
                  className="max-h-[42rem] w-full rounded-[1.25rem] bg-black object-contain"
                  src="/videos/family-budget-ai/apple-preview-1-886x1920.mp4"
                  controls
                  playsInline
                  preload="metadata"
                />
              </div>
            </div>
          </section>

          <section className="border-t border-pink-100 bg-[#fff7fb] px-6 py-10 sm:px-10 sm:py-12">
            <div className="mx-auto max-w-5xl">
              <div className="max-w-3xl space-y-4">
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.38em] text-[#b46f93]">
                  Built For Busy Households
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-[#34263d] sm:text-4xl">
                  The small features that make family budgeting easier to keep
                  up with.
                </h2>
                <p className="text-base leading-8 text-[#756778] sm:text-lg">
                  Family Budget AI is designed around the moments where real
                  budgets usually fall apart: forgotten receipts, changing
                  income, different currencies, and families who need a shared
                  plan without more admin.
                </p>
              </div>

              <div className="mt-8 space-y-5">
                {promoFeatures.map((feature, index) => {
                  const imageFirst = index % 2 === 1;

                  return (
                    <article
                      key={feature.title}
                      className="overflow-hidden rounded-[1.65rem] border border-pink-200/70 bg-white shadow-[0_22px_70px_rgba(107,78,112,0.1)]"
                    >
                      <div className="grid gap-0 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
                        <div
                          className={`relative min-h-[24rem] overflow-hidden bg-[radial-gradient(circle_at_20%_15%,rgba(255,255,255,0.92),transparent_34%),linear-gradient(135deg,#fcebf3_0%,#eef9fb_100%)] p-5 ${
                            imageFirst ? "lg:order-1" : "lg:order-2"
                          }`}
                        >
                          <div className="absolute inset-x-8 top-8 h-28 rounded-full bg-white/45 blur-3xl" />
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
                          <div className="absolute bottom-5 left-5 right-5 rounded-[1.1rem] border border-white/75 bg-white/82 px-4 py-3 shadow-[0_16px_40px_rgba(107,78,112,0.12)] backdrop-blur">
                            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#b46f93]">
                              {feature.eyebrow}
                            </p>
                          </div>
                        </div>

                        <div
                          className={`flex flex-col justify-center px-6 py-8 sm:px-8 lg:px-10 ${
                            imageFirst ? "lg:order-2" : "lg:order-1"
                          }`}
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
            </div>
          </section>
        </article>
      </Container>
    </div>
  );
}
