import { model } from "@medusajs/framework/utils"

export const IndexnowSettings = model.define("indexnow_settings", {
  id: model.text().primaryKey(),
  verified_at: model.dateTime().nullable(),
  updated_by: model.text().nullable(),
  revision: model.number(),
  data: model.json(),
})
