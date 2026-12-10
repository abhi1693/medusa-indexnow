import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { INDEXNOW, type IndexNowService } from "../../../../index"
import { staff, changeSettings } from "../../../../lib/settings-http"

export async function GET(
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse
) {
  if (!staff(req, res)) return res.sendStatus(403)
  const service = req.scope.resolve<IndexNowService>(INDEXNOW)
  return res.json({
    ...(await service.readSettings()),
    canManage: service.canManage ? await service.canManage(req) : true,
  })
}
export async function POST(
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse
) {
  return changeSettings(req, res, "save")
}
