import type { MedusaContainer } from "@medusajs/framework/types"
import { withSettingsLock } from "../lib/lock"
import { INDEXNOW, type IndexNowService } from "../index"
import { reconcile } from "../lib/reconcile"

export default async function notifyIndexNow(container: MedusaContainer) {
  const service = container.resolve<IndexNowService>(INDEXNOW)
  await withSettingsLock(container, () => reconcile(service))
}
export const config = { name: "notify-indexnow", schedule: "*/5 * * * *" }
