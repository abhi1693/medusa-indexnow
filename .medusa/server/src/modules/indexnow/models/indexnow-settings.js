"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IndexnowSettings = void 0;
const utils_1 = require("@medusajs/framework/utils");
exports.IndexnowSettings = utils_1.model.define("indexnow_settings", {
    id: utils_1.model.text().primaryKey(),
    verified_at: utils_1.model.dateTime().nullable(),
    updated_by: utils_1.model.text().nullable(),
    revision: utils_1.model.number(),
    data: utils_1.model.json(),
});
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5kZXhub3ctc2V0dGluZ3MuanMiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uLy4uL3NyYy9tb2R1bGVzL2luZGV4bm93L21vZGVscy9pbmRleG5vdy1zZXR0aW5ncy50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7QUFBQSxxREFBaUQ7QUFFcEMsUUFBQSxnQkFBZ0IsR0FBRyxhQUFLLENBQUMsTUFBTSxDQUFDLG1CQUFtQixFQUFFO0lBQ2hFLEVBQUUsRUFBRSxhQUFLLENBQUMsSUFBSSxFQUFFLENBQUMsVUFBVSxFQUFFO0lBQzdCLFdBQVcsRUFBRSxhQUFLLENBQUMsUUFBUSxFQUFFLENBQUMsUUFBUSxFQUFFO0lBQ3hDLFVBQVUsRUFBRSxhQUFLLENBQUMsSUFBSSxFQUFFLENBQUMsUUFBUSxFQUFFO0lBQ25DLFFBQVEsRUFBRSxhQUFLLENBQUMsTUFBTSxFQUFFO0lBQ3hCLElBQUksRUFBRSxhQUFLLENBQUMsSUFBSSxFQUFFO0NBQ25CLENBQUMsQ0FBQSJ9