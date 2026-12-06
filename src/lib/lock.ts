import type { ILockingModule, MedusaContainer } from "@medusajs/framework/types"
import { Modules } from "@medusajs/framework/utils"
import { INDEXNOW, type IndexNowService } from "../index"

export function withSettingsLock<T>(
  scope: MedusaContainer,
  work: () => Promise<T>
) {
  const { lockProvider } = scope.resolve<IndexNowService>(INDEXNOW)
  return scope
    .resolve<ILockingModule>(Modules.LOCKING)
    .execute("indexnow:configuration", work, {
      provider: lockProvider,
      timeout: 15,
    })
}
