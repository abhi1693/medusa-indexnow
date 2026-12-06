import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { INDEXNOW, type IndexNowService } from "../index"
import { SettingsError } from "./config"
import { withSettingsLock } from "./lock"
export function staff(req: AuthenticatedMedusaRequest, res: MedusaResponse) {
  res.setHeader("Cache-Control", "private, no-store")
  return req.auth_context?.actor_type === "user" && !!req.auth_context.actor_id
}
export async function changeSettings(
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse,
  action: "save" | "verify"
) {
  if (!staff(req, res)) return res.sendStatus(403)
  const service = req.scope.resolve<IndexNowService>(INDEXNOW)
  if (service.canManage && !(await service.canManage(req)))
    return res.sendStatus(403)
  try {
    return res.json(
      await withSettingsLock(req.scope, async () =>
        action === "verify"
          ? service.verifySettings(
              (req.body as { revision?: number } | undefined)?.revision ?? -1
            )
          : service.saveSettings(req.body, req.auth_context.actor_id)
      )
    )
  } catch (error) {
    if (error instanceof SettingsError)
      return res.status(error.status).json({ message: error.message })
    throw error
  }
}
