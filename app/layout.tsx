import type { Metadata } from "next";
import Script from "next/script";
import "@fontsource-variable/manrope";
import "@fontsource-variable/sora";

import { publicSiteUrl } from "@/lib/public-site";
import { brandName, fullBrandName, siteDescription } from "@/lib/site";

import "./globals.css";

const siteUrl = new URL(publicSiteUrl);
const umamiScriptUrl = process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL?.trim();
const umamiWebsiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID?.trim();
const umamiHostUrl = process.env.NEXT_PUBLIC_UMAMI_HOST_URL?.trim();
const umamiDomains = process.env.NEXT_PUBLIC_UMAMI_DOMAINS?.trim();
const shouldLoadUmami = Boolean(umamiScriptUrl && umamiWebsiteId);

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: `${brandName} — AI Studio`,
    template: `%s | ${brandName}`,
  },
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: fullBrandName,
    title: `${brandName} — AI Studio`,
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="bg-background font-sans text-ink antialiased">
        {shouldLoadUmami ? (
          <Script
            src={umamiScriptUrl}
            data-website-id={umamiWebsiteId}
            data-host-url={umamiHostUrl || undefined}
            data-domains={umamiDomains || undefined}
            strategy="afterInteractive"
          />
        ) : null}
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(0,214,255,0.18),_transparent_36%),radial-gradient(circle_at_80%_20%,_rgba(16,22,46,0.95),_transparent_28%),linear-gradient(180deg,_#020611_0%,_#040915_52%,_#010205_100%)]" />
          <div className="absolute left-1/2 top-32 h-80 w-80 -translate-x-1/2 rounded-full bg-accent/16 blur-3xl" />
          <div className="absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-white/6 blur-3xl" />
        </div>
        {children}
      </body>
    </html>
  );
}
