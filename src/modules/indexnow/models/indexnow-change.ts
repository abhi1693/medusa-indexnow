import { model } from "@medusajs/framework/utils"

export const IndexnowChange = model.define("indexnow_change", {
  id: model.id().primaryKey(),
  site_id: model.text().index(),
  url: model.text(),
  subject: model.text().nullable(),
})
