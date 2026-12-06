import type { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import { INDEXNOW, type IndexNowService } from "../../index"

export async function GET(req: MedusaRequest, res: MedusaResponse) {
  const { config } = req.scope.resolve<IndexNowService>(INDEXNOW)
  res.setHeader("Cache-Control", "no-cache")
  res.type("text/plain").send(config.key)
}
