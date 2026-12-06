import { SaxesParser } from "saxes"
import { siteUrl, type Configuration } from "./config"

type Entry = { loc: string; lastmod: string }
const namespace = "http://www.sitemaps.org/schemas/sitemap/0.9"
const maxBytes = 50 * 1024 * 1024

async function readDocument(
  url: string,
  origin: string,
  request: typeof fetch
) {
  const response = await request(url, {
    redirect: "error",
    signal: AbortSignal.timeout(15000),
  })
  if (!response.ok || !response.body)
    throw new Error("Sitemap HTTP " + response.status)
  const parser = new SaxesParser({ xmlns: true })
  const path: string[] = []
  let kind = "",
    ns = "",
    field = "",
    value = "",
    current: Entry | undefined
  const entries: Entry[] = []
  parser.on("doctype", () => {
    throw new Error("Unexpected sitemap DOCTYPE")
  })
  parser.on("opentag", (tag) => {
    if (!path.length) {
      kind = tag.local
      ns = tag.uri
      if (
        (kind !== "urlset" && kind !== "sitemapindex") ||
        (ns && ns !== namespace)
      )
        throw new Error("Invalid sitemap root")
    }
    const name = tag.uri === ns ? tag.local : ""
    path.push(name)
    if (path.length === 2) {
      if (name !== (kind === "urlset" ? "url" : "sitemap"))
        throw new Error("Unexpected sitemap entry")
      current = { loc: "", lastmod: "" }
    }
    if (path.length === 3 && (name === "loc" || name === "lastmod")) {
      field = name
      value = ""
    } else if (field) throw new Error("Invalid sitemap field")
  })
  const append = (text: string) => {
    if (field) value += text
  }
  parser.on("text", append)
  parser.on("cdata", append)
  parser.on("closetag", () => {
    if (path.length === 3 && current && field) {
      if (field === "loc") {
        if (current.loc || !value.trim())
          throw new Error("Invalid sitemap location")
        current.loc = siteUrl(origin, new URL(value.trim()).href)
      } else current.lastmod = value.trim()
      field = ""
    }
    if (path.length === 2 && current) {
      if (!current.loc || entries.length >= 50000)
        throw new Error("Invalid sitemap entry count or location")
      entries.push(current)
      current = undefined
    }
    path.pop()
  })
  const reader = response.body.getReader(),
    decoder = new TextDecoder("utf-8", { fatal: true })
  let size = 0
  try {
    for (;;) {
      const chunk = await reader.read()
      if (chunk.done) break
      size += chunk.value.byteLength
      if (size > maxBytes) throw new Error("Sitemap exceeds 50 MiB")
      parser.write(decoder.decode(chunk.value, { stream: true }))
    }
    parser.write(decoder.decode()).close()
  } finally {
    await reader.cancel()
  }
  return { kind, entries }
}

export async function readSitemap(
  config: Configuration,
  request: typeof fetch = fetch
) {
  const root = await readDocument(config.sitemap, config.origin, request)
  const pages = new Map<string, string>()
  const add = (entry: Entry) => {
    pages.set(entry.loc, entry.lastmod)
  }
  if (root.kind === "urlset") root.entries.forEach(add)
  else {
    for (const url of new Set(root.entries.map((entry) => entry.loc))) {
      const child = await readDocument(url, config.origin, request)
      if (child.kind !== "urlset") throw new Error("Nested sitemap index")
      child.entries.forEach(add)
    }
  }
  return pages
}
