import type { Configuration } from "./config"
import { siteUrl } from "./config"

export class SubmissionError extends Error {
  constructor(
    readonly status: number,
    readonly retryAt: Date
  ) {
    super("IndexNow returned HTTP " + status)
  }
}

export async function submit(
  config: Configuration,
  urls: string[],
  request: typeof fetch = fetch
) {
  const urlList = [...new Set(urls.map((url) => siteUrl(config.origin, url)))]
  if (!urlList.length || urlList.length > 10000)
    throw new Error("Invalid IndexNow batch size")
  const { host, key, keyLocation } = config
  const response = await request("https://api.indexnow.org/indexnow", {
    method: "POST",
    redirect: "error",
    signal: AbortSignal.timeout(10000),
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key, keyLocation, urlList }),
  })
  await response.body?.cancel()
  if (response.status === 200 || response.status === 202) return
  const now = Date.now(),
    header = response.headers.get("retry-after")
  const delay =
    header && /^\d+$/.test(header)
      ? now + Number(header) * 1000
      : Date.parse(header || "")
  const fallback =
    response.status === 429 || (response.status >= 400 && response.status < 500)
      ? 3600000
      : 300000
  const retryAt = Number.isFinite(delay) && delay > now ? delay : now + fallback
  throw new SubmissionError(
    response.status,
    new Date(Math.min(retryAt, 8640000000000000))
  )
}
