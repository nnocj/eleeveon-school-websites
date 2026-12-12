// Mirror this list in the authoritative Schools backend slug validator.
export const RESERVED_SUBDOMAINS = new Set([
  "www", "api", "schools", "learn", "downloads", "account", "accounts",
  "hub", "studio", "engine", "worlds", "zevotu", "earth", "rewire",
  "websites", "products", "applications", "developers", "docs", "support",
  "status", "admin", "auth", "mail", "smtp", "imap", "pop", "ftp",
  "cdn", "assets", "static", "media", "services", "billing", "shop",
  "store", "releases", "updates", "dashboard", "login", "about", "contact",
]);
export function isSchoolSlug(slug: string) {
  return /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(slug) &&
    !RESERVED_SUBDOMAINS.has(slug);
}
