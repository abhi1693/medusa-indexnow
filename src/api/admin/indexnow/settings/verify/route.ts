import type {
  AuthenticatedMedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { changeSettings } from "../../../../../lib/settings-http"
export async function POST(
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse
) {
  return changeSettings(req, res, "verify")
}
