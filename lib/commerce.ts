const defaultCommerceApiBaseUrl =
  process.env.NODE_ENV === "production"
    ? "https://api.mydevstudio.co.uk/api"
    : "http://127.0.0.1:10000/api";

function normalizeCommerceApiBaseUrl(value: string | undefined) {
  const trimmedValue = value?.trim();

  if (!trimmedValue) {
    return defaultCommerceApiBaseUrl;
  }

  const url = new URL(
    /^https?:\/\//i.test(trimmedValue)
      ? trimmedValue
      : `https://${trimmedValue}`,
  );

  url.hash = "";
  url.search = "";

  const normalizedPath = url.pathname.replace(/\/+$/, "");
  url.pathname = normalizedPath || "";

  return url.toString().replace(/\/$/, "");
}

export const publicCommerceApiBaseUrl = normalizeCommerceApiBaseUrl(
  process.env.NEXT_PUBLIC_COMMERCE_API_BASE_URL,
);

export function commerceApiUrl(path: string) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${publicCommerceApiBaseUrl}${normalizedPath}`;
}
