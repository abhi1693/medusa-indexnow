export const INDEXNOW = "indexnow"
export const KEY_PATH = "/indexnow-key.txt"
export type CatalogEntity =
  | "product"
  | "product_category"
  | "product_collection"
export type Options = {
  storefrontUrl: string
  key: string
  sitemapPath?: string
  submitExisting?: boolean
  routes?: Partial<Record<CatalogEntity, string>>
}

export function siteUrl(origin: string, input: string) {
  const url = new URL(input, origin)
  if (url.origin !== origin || url.username || url.password || url.hash)
    throw new Error("IndexNow URL must belong to the configured storefront")
  return url.href
}

export function configuration(options: Options) {
  const site = new URL(options.storefrontUrl)
  if (site.protocol !== "https:" || site.href !== site.origin + "/")
    throw new Error("IndexNow storefrontUrl must be a public HTTPS origin")
  if (
    typeof options.key !== "string" ||
    options.key.length < 8 ||
    options.key.length > 128 ||
    /[^A-Za-z0-9-]/.test(options.key)
  )
    throw new Error(
      "IndexNow key must contain 8 to 128 letters, numbers or hyphens"
    )
  const routes = {
    product: "/products/",
    product_category: "/categories/",
    product_collection: "/collections/",
    ...options.routes,
  }
  for (const prefix of Object.values(routes)) {
    if (!prefix.startsWith("/") || !prefix.endsWith("/") || /[?#]/.test(prefix))
      throw new Error(
        "IndexNow route prefixes must be storefront directory paths"
      )
    siteUrl(site.origin, prefix)
  }
  return {
    origin: site.origin,
    host: site.host,
    key: options.key,
    keyLocation: siteUrl(site.origin, KEY_PATH),
    sitemap: siteUrl(site.origin, options.sitemapPath ?? "/sitemap.xml"),
    submitExisting: options.submitExisting === true,
    routes,
  }
}
export type Configuration = ReturnType<typeof configuration>

export function indexNowPlugins(env: NodeJS.ProcessEnv) {
  if (env.INDEXNOW_ENABLED !== "true") return []
  const options: Options = {
    storefrontUrl: env.INDEXNOW_STOREFRONT_URL ?? "",
    key: env.INDEXNOW_KEY ?? "",
  }
  configuration(options)
  return [{ resolve: "@abhi1693/medusa-indexnow", options }]
}
