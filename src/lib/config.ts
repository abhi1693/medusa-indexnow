export const INDEXNOW = "indexnow"
export type CatalogEntity =
  | "product"
  | "product_category"
  | "product_collection"

export const defaultSettings = {
  enabled: false,
  storefrontUrl: "",
  key: "",
  sitemapPath: "/sitemap.xml",
  submitExisting: false,
  routes: {
    product: "/products/",
    product_category: "/categories/",
    product_collection: "/collections/",
  },
}
export type Settings = typeof defaultSettings
export class SettingsError extends Error {
  constructor(
    message: string,
    readonly status = 400
  ) {
    super(message)
  }
}

export function siteUrl(origin: string, input: string) {
  const url = new URL(input, origin)
  if (url.origin !== origin || url.username || url.password || url.hash)
    throw new SettingsError(
      "IndexNow URL must belong to the configured storefront"
    )
  return url.href
}
function requiredString(value: unknown) {
  if (typeof value !== "string")
    throw new SettingsError("Invalid IndexNow settings")
  return value.trim()
}
function path(value: unknown, directory: boolean) {
  const input = requiredString(value)
  if (
    !input.startsWith("/") ||
    input.startsWith("//") ||
    /[?#\\\s]/.test(input) ||
    new URL(input, "https://example.org").pathname !== input ||
    (directory && !input.endsWith("/"))
  )
    throw new SettingsError(
      directory
        ? "Route prefixes must start and end with a slash."
        : "Enter a storefront sitemap path starting with a slash."
    )
  return input
}
export function settingsFrom(input: unknown): Settings {
  if (!input || typeof input !== "object")
    throw new SettingsError("Invalid IndexNow settings")
  const data = input as Partial<Settings>
  if (
    typeof data.enabled !== "boolean" ||
    typeof data.submitExisting !== "boolean"
  )
    throw new SettingsError("Invalid IndexNow switches.")
  let storefrontUrl = requiredString(data.storefrontUrl)
  if (storefrontUrl || data.enabled) {
    if (!URL.canParse(storefrontUrl))
      throw new SettingsError("Enter the storefront HTTPS origin.")
    const url = new URL(storefrontUrl)
    if (url.protocol !== "https:" || url.href !== url.origin + "/")
      throw new SettingsError(
        "Enter the storefront HTTPS origin without a path."
      )
    storefrontUrl = url.origin
  }
  const key = requiredString(data.key)
  if ((key || data.enabled) && !/^[A-Za-z0-9-]{8,128}$/.test(key))
    throw new SettingsError(
      "The ownership key must contain 8 to 128 letters, numbers or hyphens."
    )
  return {
    enabled: data.enabled,
    storefrontUrl,
    key,
    submitExisting: data.submitExisting,
    sitemapPath: path(data.sitemapPath, false),
    routes: {
      product: path(data.routes?.product, true),
      product_category: path(data.routes?.product_category, true),
      product_collection: path(data.routes?.product_collection, true),
    },
  }
}
export function configuration(settings: Settings) {
  const {
    storefrontUrl: origin,
    key,
    sitemapPath,
    submitExisting,
    routes,
  } = settings
  return {
    origin,
    host: new URL(origin).host,
    key,
    keyLocation: siteUrl(origin, "/" + key + ".txt"),
    sitemap: siteUrl(origin, sitemapPath),
    submitExisting,
    routes,
  }
}
export type Configuration = ReturnType<typeof configuration>
