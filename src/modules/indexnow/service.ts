import type { AuthenticatedMedusaRequest } from "@medusajs/framework/http"
import type { EntityManager } from "@medusajs/framework/mikro-orm/postgresql"
import type { Context } from "@medusajs/framework/types"
import {
  InjectTransactionManager,
  MedusaContext,
  MedusaService,
} from "@medusajs/framework/utils"
import { verifyHostedKey } from "../../lib/verify"
import { IndexnowSite } from "./models/indexnow-site"
import { IndexnowChange } from "./models/indexnow-change"
import { IndexnowSettings } from "./models/indexnow-settings"
import {
  configuration,
  settingsFrom,
  SettingsError,
  siteUrl,
  type Configuration,
} from "../../lib/config"

export default class IndexnowService extends MedusaService({
  IndexnowSite,
  IndexnowChange,
  IndexnowSettings,
}) {
  private readonly manager: EntityManager
  private readonly developmentHttpOrigins: Set<string>
  readonly canManage?: (req: AuthenticatedMedusaRequest) => Promise<boolean>
  readonly lockProvider?: string
  constructor(
    container: Record<string, unknown> & { manager: EntityManager },
    options: {
      lockProvider?: string
      developmentHttpOrigins?: string[]
      canManage?: (req: AuthenticatedMedusaRequest) => Promise<boolean>
    } = {}
  ) {
    super(container)
    this.manager = container.manager
    this.developmentHttpOrigins = new Set(
      process.env.NODE_ENV === "development"
        ? options.developmentHttpOrigins?.map((origin) =>
            origin.trim().replace(/\/$/, "")
          )
        : []
    )
    this.canManage = options.canManage
    this.lockProvider = options.lockProvider
  }
  private allowsOrigin(origin: string) {
    return (
      !origin.startsWith("http:") || this.developmentHttpOrigins.has(origin)
    )
  }
  private requireAllowedOrigin(origin: string) {
    if (!this.allowsOrigin(origin))
      throw new SettingsError(
        this.developmentHttpOrigins.size
          ? "Use HTTPS or a configured development HTTP storefront origin."
          : "Use HTTPS for the storefront origin."
      )
  }

  async readSettings() {
    const [row] = await this.listIndexnowSettings({ id: "default" })
    if (!row)
      throw new Error("IndexNow settings are missing. Run database migrations.")
    return {
      revision: row.revision,
      verifiedAt: row.verified_at?.toISOString() ?? null,
      ...settingsFrom(row.data),
    }
  }
  async activeConfiguration() {
    const settings = await this.readSettings()
    return settings.enabled && this.allowsOrigin(settings.storefrontUrl)
      ? configuration(settings)
      : null
  }
  // HTTP writers and reconciliation hold the same native locking-module lock.
  async saveSettings(input: unknown, actor: string) {
    const settings = settingsFrom(input)
    this.requireAllowedOrigin(settings.storefrontUrl)
    const revision = (input as { revision?: number }).revision
    if (
      typeof revision !== "number" ||
      !Number.isSafeInteger(revision) ||
      revision < 0
    )
      throw new SettingsError("Invalid settings revision.")
    const changed = await this.manager
      .getKnex()("indexnow_settings")
      .where({ id: "default", revision })
      .update({
        data: JSON.stringify(settings),
        revision: revision + 1,
        updated_by: actor,
        verified_at: null,
        updated_at: new Date(),
      })
    if (!changed)
      throw new SettingsError("Settings changed. Reload before saving.", 409)
    return { revision: revision + 1, verifiedAt: null, ...settings }
  }
  async verifySettings(revision: number) {
    const settings = await this.readSettings()
    if (!settings.enabled || settings.revision !== revision)
      throw new SettingsError(
        "Save and enable the current connection before verifying.",
        409
      )
    this.requireAllowedOrigin(settings.storefrontUrl)
    await verifyHostedKey(configuration(settings))
    const verifiedAt = new Date()
    const changed = await this.manager
      .getKnex()("indexnow_settings")
      .where({ id: "default", revision })
      .update({ verified_at: verifiedAt })
    if (!changed)
      throw new SettingsError("Settings changed. Reload before verifying.", 409)
    return { verifiedAt: verifiedAt.toISOString(), revision }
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
    const config = await this.activeConfiguration()
    if (config) await this.queueChanges(config, paths, subject)
  }

  async queueChanges(config: Configuration, paths: string[], subject?: string) {
    const urls = new Set(paths.map((path) => siteUrl(config.origin, path)))
    const required = subject ? siteUrl(config.origin, subject) : null
    if (urls.size)
      await this.createIndexnowChanges(
        Array.from(urls, (url) => ({
          site_id: config.origin,
          url,
          subject: required,
        }))
      )
  }
}
