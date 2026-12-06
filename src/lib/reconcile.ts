import type IndexnowService from "../modules/indexnow/service"
import { readSitemap } from "./sitemap"
import { submit, SubmissionError } from "./submit"

export async function reconcile(
  service: IndexnowService,
  request: typeof fetch = fetch
) {
  const config = await service.activeConfiguration()
  if (!config) return 0
  const id = config.origin
  const [previous] = await service.listIndexnowSites({ id })
  if (previous?.retry_at && previous.retry_at.getTime() > Date.now()) return 0

  // Take a bounded snapshot of the journal before reading the storefront.
  // Entries appended while the job runs belong to a subsequent scan.
  const journal = await service.listIndexnowChanges(
    { site_id: id },
    {
      take: 10000,
      order: { created_at: "ASC", id: "ASC" },
      select: ["id", "url", "subject"],
    }
  )
  const visible = await readSitemap(config, request)
  const known = new Map<string, string>(
    previous ? JSON.parse(previous.pages) : []
  )
  if (!previous) {
    if (!config.submitExisting)
      for (const [url, version] of visible) known.set(url, version)
    await service.createIndexnowSites({ id, pages: JSON.stringify([...known]) })
  }
  const changes = new Set<string>()
  for (const [url, version] of visible)
    if (known.get(url) !== version) changes.add(url)
  for (const url of known.keys()) if (!visible.has(url)) changes.add(url)
  const receipts = new Map<string, string[]>()
  const ignored: string[] = []
  for (const event of journal) {
    if (
      (event.subject &&
        !visible.has(event.subject) &&
        !known.has(event.subject)) ||
      (!visible.has(event.url) && !known.has(event.url))
    ) {
      ignored.push(event.id)
      continue
    }
    changes.add(event.url)
    const ids = receipts.get(event.url) ?? []
    ids.push(event.id)
    receipts.set(event.url, ids)
  }
  if (ignored.length) await service.deleteIndexnowChanges(ignored)
  const urls = [...changes]
  for (let offset = 0; offset < urls.length; offset += 10000) {
    const batch = urls.slice(offset, offset + 10000)
    try {
      await submit(config, batch, request)
    } catch (error) {
      if (error instanceof SubmissionError)
        await service.updateIndexnowSites({ id, retry_at: error.retryAt })
      throw error
    }
    for (const url of batch) {
      if (visible.has(url)) known.set(url, visible.get(url)!)
      else known.delete(url)
    }
    await service.acknowledge(
      id,
      JSON.stringify([...known]),
      batch.flatMap((url) => receipts.get(url) ?? [])
    )
  }
  return urls.length
}
