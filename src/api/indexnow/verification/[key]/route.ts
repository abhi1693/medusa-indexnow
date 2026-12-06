import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { INDEXNOW, type IndexNowService } from "../../../../index"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  res.setHeader("Cache-Control", "no-store")
  const config = await req.scope
    .resolve<IndexNowService>(INDEXNOW)
    .activeConfiguration()
  if (
    !config ||
    req.params.key !== config.key ||
    req.query.origin !== config.origin
  )
    return res.sendStatus(404)
  return res.type("text/plain").send(config.key)
}
