import { publicSiteHostname } from "@/lib/public-site";

export const brandName = "Family Budget AI";
export const fullBrandName = "Family Budget AI";
export const brandTagline = "Family Budget App";

export const siteDescription =
  "Family Budget AI is a no-subscription budget tracker for families, with receipt scanning, shared budgets, savings pots, partner sync, and AI planning.";

export const navigation = [
  { label: "App", href: "/products/family-budget-ai" },
  { label: "Story", href: "/articles/family-budget-ai" },
  { label: "Stores", href: "/products/family-budget-ai#stores" },
] as const;

export const primaryCtaLabel = "Find the app";
export const primaryCtaHref = "/products/family-budget-ai#stores";

export const heroContent = {
  eyebrow: "Family Budget AI",
  titleLine1: "No-subscription",
  titleLine2: "family budgeting.",
  sub: "Track household spending, bills, savings pots, receipts, currencies, and partner sync in one calmer app.",
  primaryCta: { label: "Find the app", href: "/products/family-budget-ai#stores" },
  secondaryCta: { label: "Read the story", href: "/articles/family-budget-ai" },
} as const;

export const demoContent = {
  eyebrow: "In action",
  title: "Budget together without another subscription.",
  sub: "Family Budget AI keeps receipts, bills, savings pots, and what-if planning in one shared household workflow.",
} as const;

export const servicesContent = {
  eyebrow: "Features",
  title: "What it helps with.",
} as const;

export const servicesList = [
  {
    number: "01",
    title: "Shared budgets",
    description: "Keep household money visible across the family instead of split across notes and separate apps.",
  },
  {
    number: "02",
    title: "Receipt scanning",
    description: "Snap receipts and review the extracted details before saving them into the right section.",
  },
  {
    number: "03",
    title: "What-if planning",
    description: "Use AI-assisted planning to understand how bills, income changes, and spending choices affect the month.",
  },
  {
    number: "04",
    title: "Languages and currencies",
    description: "Adapt the app for different households, countries, and family setups.",
  },
] as const;

export const outcomesContent = {
  eyebrow: "Result",
  title: "A calmer month.",
} as const;

export const outcomesList = [
  { metric: "1", label: "Household view", sub: "Bills, income, savings, and spending together." },
  { metric: "No", label: "Subscription", sub: "Designed as a one-off app purchase." },
  { metric: "AI", label: "Planning", sub: "What-if guidance for real family decisions." },
  { metric: "Multi", label: "Currency", sub: "Built for families in different countries." },
] as const;

export const productsContent = {
  eyebrow: "Live app",
  title: "Family Budget AI.",
  lead: "A no-subscription budget tracker for families who want shared money planning without adverts or constant upgrades.",
} as const;

export const familyBudgetAiProduct = {
  category: "Live app",
  title: "Family Budget AI",
  subtitle: "No-subscription budget tracker for families",
  summary:
    "Family Budget AI helps busy households plan bills, savings pots, school costs, receipts, partner sync, currencies, and what-if month-end decisions in one calm AI-assisted workflow.",
  detailHref: "/products/family-budget-ai",
  screenshot: "/images/family-budget-ai/feature-graphic.png",
  icon: "/images/family-budget-ai/icon-512.png",
  articleHref: "/articles/family-budget-ai",
  trustBadges: ["Family budgeting", "Partner sync", "Receipt scanning", "AI planner"],
  homepagePoints: [
    "Household budget dashboard",
    "Bills, pots, school fees, and kids clubs",
    "Partner sync and AI budget assistant",
  ],
} as const;

export type ProjectPage = {
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  summary: string;
  status: string;
  availability: string;
  pricing?: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  tags: string[];
  outcomes: string[];
  promoSections: Array<{
    title: string;
    body: string;
  }>;
  accent: "default" | "gold" | "cyan";
  appStoreReady?: boolean;
  heroImage?: string;
  icon?: string;
  articleHref?: string;
  promoVideo?: string;
  storeListings?: Array<{
    label: string;
    title: string;
    href?: string;
  }>;
  screenshots?: Array<{
    src: string;
    alt: string;
    caption?: string;
    width: number;
    height: number;
  }>;
};

export const projectPages: ProjectPage[] = [
  {
    slug: "family-budget-ai",
    category: familyBudgetAiProduct.category,
    title: familyBudgetAiProduct.title,
    subtitle: familyBudgetAiProduct.subtitle,
    summary: familyBudgetAiProduct.summary,
    status: "Live app-store product",
    availability: "Consumer family finance app",
    primaryCta: {
      label: "Read the story",
      href: familyBudgetAiProduct.articleHref,
    },
    secondaryCta: {
      label: "Find the app",
      href: "/products/family-budget-ai#stores",
    },
    tags: ["Family budget", "Bills", "Savings pots", "Partner sync", "AI assistant"],
    outcomes: [
      "Shared household budget dashboard",
      "Income, bills, pots, and school costs in one place",
      "Partner sync for couples and families",
      "AI assistant for clearer money planning",
    ],
    promoSections: [
      {
        title: "Built for real family money admin",
        body: "Family Budget AI focuses on the recurring financial jobs households actually manage: monthly bills, school fees, savings pots, children’s clubs, household setup, and shared decision-making.",
      },
      {
        title: "No subscriptions or ad-heavy upsells",
        body: "The app is positioned as a one-off purchase for families who want calmer money tracking without monthly fees, adverts, or constant upgrade prompts.",
      },
    ],
    accent: "cyan",
    appStoreReady: true,
    heroImage: familyBudgetAiProduct.screenshot,
    icon: familyBudgetAiProduct.icon,
    articleHref: familyBudgetAiProduct.articleHref,
    promoVideo: "/videos/family-budget-ai/apple-preview-1-886x1920.mp4",
    storeListings: [
      {
        label: "Apple App Store",
        title: "Family Budget AI Tracker",
        href: "https://apps.apple.com/gb/app/family-budget-ai-tracker/id6763935731",
      },
      {
        label: "Google Play",
        title: "Family Budget AI",
        href: "https://play.google.com/store/apps/details?id=uk.co.mydevstudio.familybudgetai",
      },
      {
        label: "Amazon Appstore",
        title: "Family Budget AI",
        href: "https://www.amazon.com/gp/mas/dl/android?p=uk.co.mydevstudio.familybudgetai.amazon",
      },
      {
        label: "Huawei AppGallery",
        title: "Family Budget AI",
        href: "https://appgallery.huawei.com/search/Family%20Budget%20AI",
      },
    ],
    screenshots: [
      {
        src: "/images/family-budget-ai/app-store/01-home-6.9.png",
        alt: "Family Budget AI home screen app store screenshot",
        caption: "Manage income, bills, groceries, transport, and everyday family spending in one simple app.",
        width: 1320,
        height: 2868,
      },
      {
        src: "/images/family-budget-ai/app-store/02-income-6.5.png",
        alt: "Family Budget AI income app store screenshot",
        caption: "Track household income clearly, including shared family contributions.",
        width: 1242,
        height: 2688,
      },
      {
        src: "/images/family-budget-ai/app-store/04-pots-6.5.png",
        alt: "Family Budget AI savings pots app store screenshot",
        caption: "Use savings pots for short-term goals, family treats, school costs, and planned spending.",
        width: 1242,
        height: 2688,
      },
      {
        src: "/images/family-budget-ai/app-store/05-school-fees-6.5.png",
        alt: "Family Budget AI school fees app store screenshot",
        caption: "Keep school fees, clubs, uniforms, and children’s costs visible before they pile up.",
        width: 1242,
        height: 2688,
      },
      {
        src: "/images/family-budget-ai/app-store/10-partner-sync-6.5.png",
        alt: "Family Budget AI partner sync app store screenshot",
        caption: "Keep both phones connected to the same household budget.",
        width: 1242,
        height: 2688,
      },
      {
        src: "/images/family-budget-ai/app-store/07-theme-customization-6.5.png",
        alt: "Family Budget AI theme customisation app store screenshot",
        caption: "Choose the look that makes the app feel easy to come back to.",
        width: 1242,
        height: 2688,
      },
      {
        src: "/images/family-budget-ai/app-store/09-family-settings-6.5.png",
        alt: "Family Budget AI family settings app store screenshot",
        caption: "Set up family details once and keep the household view organised.",
        width: 1242,
        height: 2688,
      },
      {
        src: "/images/family-budget-ai/app-store/03-sync-reminders-6.5.png",
        alt: "Family Budget AI sync reminders app store screenshot",
        caption: "Gentle reminders help keep shared budgeting up to date.",
        width: 1242,
        height: 2688,
      },
    ],
  },
];

export const products = [
  {
    category: familyBudgetAiProduct.category,
    title: familyBudgetAiProduct.title,
    subtitle: familyBudgetAiProduct.subtitle,
    copy: familyBudgetAiProduct.summary,
    tags: ["Family budget", "Receipt scan", "AI planner"],
    cta: "View app",
    href: familyBudgetAiProduct.detailHref,
    tone: "cyan" as const,
    icon: familyBudgetAiProduct.icon,
  },
] as const;

export const customContent = {
  eyebrow: "Family Budget AI",
  titleLead: "Built by a family.",
  titleAccent: " For families.",
  sub: "The app was created for real household money admin: shared spending, bills, school costs, savings pots, and month-end planning.",
} as const;

export const customFeatureList = [
  "One-off purchase positioning",
  "Partner sync for shared households",
  "Receipt scanning with review before saving",
  "What-if AI planning for monthly decisions",
  "Language and currency support",
] as const;

export const finalCtaContent = {
  eyebrow: "Get the app",
  title: "Ready to budget together?",
  copy: "Read the founder story or open the app listing for your device.",
  primaryCta: { label: "Find the app", href: "/products/family-budget-ai#stores" },
  secondaryCta: { label: "Read the story", href: "/articles/family-budget-ai" },
} as const;

export const footerBrandStatement = "No-subscription budgeting for families.";
export const footerCommercialLine = "Built for shared household money, receipts, savings pots, and calmer planning.";

export const footerContactLinks = [
  { label: "Read the story", href: "/articles/family-budget-ai" },
  { label: "Find the app", href: "/products/family-budget-ai#stores" },
] as const;

export const footerColumns = [
  {
    title: "App",
    links: [
      { label: "Family Budget AI", href: "/products/family-budget-ai" },
      { label: "Founder story", href: "/articles/family-budget-ai" },
      { label: "App stores", href: "/products/family-budget-ai#stores" },
    ],
  },
  {
    title: "Features",
    links: [
      { label: "Receipt scanning", href: "/products/family-budget-ai" },
      { label: "What-if planner", href: "/products/family-budget-ai" },
      { label: "Languages and currencies", href: "/products/family-budget-ai" },
    ],
  },
] as const;

export const footerMeta = {
  copyright: `© ${new Date().getFullYear()} Family Budget AI. All rights reserved.`,
  domain: publicSiteHostname,
} as const;
