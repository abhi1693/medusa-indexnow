"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IndexnowSite = void 0;
const utils_1 = require("@medusajs/framework/utils");
exports.IndexnowSite = utils_1.model.define("indexnow_site", {
    id: utils_1.model.text().primaryKey(),
    // A scalar checkpoint is replaced as a whole. JSON object updates merge removed URLs.
    pages: utils_1.model.text(),
    retry_at: utils_1.model.dateTime().nullable(),
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5kZXhub3ctc2l0ZS5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uLy4uL3NyYy9tb2R1bGVzL2luZGV4bm93L21vZGVscy9pbmRleG5vdy1zaXRlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7OztBQUFBLHFEQUFpRDtBQUVwQyxRQUFBLFlBQVksR0FBRyxhQUFLLENBQUMsTUFBTSxDQUFDLGVBQWUsRUFBRTtJQUN4RCxFQUFFLEVBQUUsYUFBSyxDQUFDLElBQUksRUFBRSxDQUFDLFVBQVUsRUFBRTtJQUM3QixzRkFBc0Y7SUFDdEYsS0FBSyxFQUFFLGFBQUssQ0FBQyxJQUFJLEVBQUU7SUFDbkIsUUFBUSxFQUFFLGFBQUssQ0FBQyxRQUFRLEVBQUUsQ0FBQyxRQUFRLEVBQUU7Q0FDdEMsQ0FBQyxDQUFBIn0=