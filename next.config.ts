import type { NextConfig } from "next";

function normalizeApiOrigin(value: string | undefined) {
  const trimmedValue = value?.trim();

  if (!trimmedValue) {
    return "https://api.mydevstudio.co.uk";
  }

  const parsed = new URL(
    /^https?:\/\//i.test(trimmedValue)
      ? trimmedValue
      : `https://${trimmedValue}`,
  );

  return parsed.origin;
}

function normalizeOptionalOrigin(value: string | undefined) {
  const trimmedValue = value?.trim();

  if (!trimmedValue) {
    return undefined;
  }

  const parsed = new URL(
    /^https?:\/\//i.test(trimmedValue)
      ? trimmedValue
      : `https://${trimmedValue}`,
  );

  return parsed.origin;
}

const commerceApiOrigin = normalizeApiOrigin(
  process.env.NEXT_PUBLIC_COMMERCE_API_BASE_URL,
);
const umamiScriptOrigin = normalizeOptionalOrigin(
  process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL,
);
const umamiHostOrigin = normalizeOptionalOrigin(
  process.env.NEXT_PUBLIC_UMAMI_HOST_URL,
);
const analyticsOrigins = Array.from(
  new Set([umamiScriptOrigin, umamiHostOrigin].filter(Boolean)),
).join(" ");
const isDevelopment = process.env.NODE_ENV !== "production";

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  `connect-src 'self' ${commerceApiOrigin}${analyticsOrigins ? ` ${analyticsOrigins}` : ""}`,
  "font-src 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "frame-src 'none'",
  "img-src 'self' data: blob:",
  "manifest-src 'self'",
  "media-src 'self'",
  "object-src 'none'",
  `script-src 'self' 'unsafe-inline'${analyticsOrigins ? ` ${analyticsOrigins}` : ""}${isDevelopment ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "worker-src 'self' blob:",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), geolocation=(), microphone=(), payment=(), usb=(), browsing-topics=()",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "Content-Security-Policy",
    value: contentSecurityPolicy,
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/studio",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow, noarchive",
          },
        ],
      },
      {
        source: "/studio/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow, noarchive",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
