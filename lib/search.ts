import type { SearchEngine } from "@/types/homepage";

const searchEngines: Record<SearchEngine, string> = {
  google: "https://www.google.com/search?q=",
  bing: "https://www.bing.com/search?q=",
  duckduckgo: "https://duckduckgo.com/?q=",
  brave: "https://search.brave.com/search?q=",
};

export function isUrl(value: string): boolean {
  const trimmed = value.trim();

  if (!trimmed) {
    return false;
  }

  try {
    const url = new URL(
      trimmed.startsWith("http")
        ? trimmed
        : `https://${trimmed}`
    );

    return Boolean(url.hostname.includes("."));
  } catch {
    return false;
  }
}

export function getSearchUrl(
  query: string,
  engine: SearchEngine
): string {
  return `${searchEngines[engine]}${encodeURIComponent(
    query
  )}`;
}

export function getNavigationUrl(
  input: string,
  engine: SearchEngine
): string {
  const value = input.trim();

  if (isUrl(value)) {
    return value.startsWith("http")
      ? value
      : `https://${value}`;
  }

  return getSearchUrl(value, engine);
}