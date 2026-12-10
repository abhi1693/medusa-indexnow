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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5kZXhub3ctY2hhbmdlLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vLi4vc3JjL21vZHVsZXMvaW5kZXhub3cvbW9kZWxzL2luZGV4bm93LWNoYW5nZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7QUFBQSxxREFBaUQ7QUFFcEMsUUFBQSxjQUFjLEdBQUcsYUFBSyxDQUFDLE1BQU0sQ0FBQyxpQkFBaUIsRUFBRTtJQUM1RCxFQUFFLEVBQUUsYUFBSyxDQUFDLEVBQUUsRUFBRSxDQUFDLFVBQVUsRUFBRTtJQUMzQixPQUFPLEVBQUUsYUFBSyxDQUFDLElBQUksRUFBRSxDQUFDLEtBQUssRUFBRTtJQUM3QixHQUFHLEVBQUUsYUFBSyxDQUFDLElBQUksRUFBRTtJQUNqQixPQUFPLEVBQUUsYUFBSyxDQUFDLElBQUksRUFBRSxDQUFDLFFBQVEsRUFBRTtDQUNqQyxDQUFDLENBQUEifQ==