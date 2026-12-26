"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IndexnowChange = void 0;
const utils_1 = require("@medusajs/framework/utils");
exports.IndexnowChange = utils_1.model.define("indexnow_change", {
    id: utils_1.model.id().primaryKey(),
    site_id: utils_1.model.text().index(),
    url: utils_1.model.text(),
    subject: utils_1.model.text().nullable(),
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5kZXhub3ctY2hhbmdlLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvbW9kdWxlcy9pbmRleG5vdy9tb2RlbHMvaW5kZXhub3ctY2hhbmdlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7OztBQUFBLHFEQUFpRDtBQUVwQyxRQUFBLGNBQWMsR0FBRyxhQUFLLENBQUMsTUFBTSxDQUFDLGlCQUFpQixFQUFFO0lBQzVELEVBQUUsRUFBRSxhQUFLLENBQUMsRUFBRSxFQUFFLENBQUMsVUFBVSxFQUFFO0lBQzNCLE9BQU8sRUFBRSxhQUFLLENBQUMsSUFBSSxFQUFFLENBQUMsS0FBSyxFQUFFO0lBQzdCLEdBQUcsRUFBRSxhQUFLLENBQUMsSUFBSSxFQUFFO0lBQ2pCLE9BQU8sRUFBRSxhQUFLLENBQUMsSUFBSSxFQUFFLENBQUMsUUFBUSxFQUFFO0NBQ2pDLENBQUMsQ0FBQSJ9