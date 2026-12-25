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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5kZXhub3ctc2l0ZS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vLi4vc3JjL21vZHVsZXMvaW5kZXhub3cvbW9kZWxzL2luZGV4bm93LXNpdGUudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEscURBQWlEO0FBRXBDLFFBQUEsWUFBWSxHQUFHLGFBQUssQ0FBQyxNQUFNLENBQUMsZUFBZSxFQUFFO0lBQ3hELEVBQUUsRUFBRSxhQUFLLENBQUMsSUFBSSxFQUFFLENBQUMsVUFBVSxFQUFFO0lBQzdCLHNGQUFzRjtJQUN0RixLQUFLLEVBQUUsYUFBSyxDQUFDLElBQUksRUFBRTtJQUNuQixRQUFRLEVBQUUsYUFBSyxDQUFDLFFBQVEsRUFBRSxDQUFDLFFBQVEsRUFBRTtDQUN0QyxDQUFDLENBQUEifQ==