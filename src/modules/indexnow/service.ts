import type { Context } from "@medusajs/framework/types"
import {
  InjectTransactionManager,
  MedusaContext,
  MedusaService,
} from "@medusajs/framework/utils"
import { IndexnowSite } from "./models/indexnow-site"
import { IndexnowChange } from "./models/indexnow-change"
import { configuration, siteUrl, type Options } from "../../lib/config"

export default class IndexnowService extends MedusaService({
  IndexnowSite,
  IndexnowChange,
}) {
  readonly config
  constructor(container: Record<string, unknown>, options: Options) {
    super(container)
    this.config = configuration(options)
  }
  @InjectTransactionManager()
  async acknowledge(
    id: string,
    pages: string,
    receipts: string[],
    @MedusaContext() context: Context = {}
  ) {
    await this.updateIndexnowSites({ id, pages, retry_at: null }, context)
    if (receipts.length) await this.deleteIndexnowChanges(receipts, context)
  }

  async notify(paths: string[], subject?: string) {
    const urls = new Set(paths.map((path) => siteUrl(this.config.origin, path)))
    const required = subject ? siteUrl(this.config.origin, subject) : null
    if (urls.size)
      await this.createIndexnowChanges(
        Array.from(urls, (url) => ({
          site_id: this.config.origin,
          url,
          subject: required,
        }))
      )
  }
}
