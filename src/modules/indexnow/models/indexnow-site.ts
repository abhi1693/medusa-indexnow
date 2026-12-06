import { model } from "@medusajs/framework/utils"

export const IndexnowSite = model.define("indexnow_site", {
  id: model.text().primaryKey(),
  // A scalar checkpoint is replaced as a whole. JSON object updates merge removed URLs.
  pages: model.text(),
  retry_at: model.dateTime().nullable(),
})
