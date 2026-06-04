const defaultPublicSiteUrl =
  process.env.NODE_ENV === "production"
    ? "https://www.mydevstudio.co.uk"
    : "http://localhost:3000";

function normalizePublicSiteUrl(value: string | undefined) {
  const trimmedValue = value?.trim();

  if (!trimmedValue) {
    return defaultPublicSiteUrl;
  }

  const url = new URL(
    /^https?:\/\//i.test(trimmedValue)
      ? trimmedValue
      : `https://${trimmedValue}`,
  );

  url.hash = "";
  url.search = "";
  url.pathname = "/";

  return url.toString().replace(/\/$/, "");
}

export const publicSiteUrl = normalizePublicSiteUrl(
  process.env.NEXT_PUBLIC_SITE_URL,
);

export const publicSiteHostname = new URL(publicSiteUrl).hostname;
