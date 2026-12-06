import type { ILockingModule, MedusaContainer } from "@medusajs/framework/types"
import { Modules } from "@medusajs/framework/utils"
import { INDEXNOW, type IndexNowService } from "../index"
import { reconcile } from "../lib/reconcile"

export default async function notifyIndexNow(container: MedusaContainer) {
  const service = container.resolve<IndexNowService>(INDEXNOW)
  await container
    .resolve<ILockingModule>(Modules.LOCKING)
    .execute("indexnow:" + service.config.origin, () => reconcile(service), {
      timeout: 1,
    })
}
export const config = { name: "notify-indexnow", schedule: "*/5 * * * *" }
