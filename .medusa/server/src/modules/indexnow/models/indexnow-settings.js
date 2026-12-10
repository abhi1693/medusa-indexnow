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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiaW5kZXhub3ctc2V0dGluZ3MuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvbW9kdWxlcy9pbmRleG5vdy9tb2RlbHMvaW5kZXhub3ctc2V0dGluZ3MudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEscURBQWlEO0FBRXBDLFFBQUEsZ0JBQWdCLEdBQUcsYUFBSyxDQUFDLE1BQU0sQ0FBQyxtQkFBbUIsRUFBRTtJQUNoRSxFQUFFLEVBQUUsYUFBSyxDQUFDLElBQUksRUFBRSxDQUFDLFVBQVUsRUFBRTtJQUM3QixXQUFXLEVBQUUsYUFBSyxDQUFDLFFBQVEsRUFBRSxDQUFDLFFBQVEsRUFBRTtJQUN4QyxVQUFVLEVBQUUsYUFBSyxDQUFDLElBQUksRUFBRSxDQUFDLFFBQVEsRUFBRTtJQUNuQyxRQUFRLEVBQUUsYUFBSyxDQUFDLE1BQU0sRUFBRTtJQUN4QixJQUFJLEVBQUUsYUFBSyxDQUFDLElBQUksRUFBRTtDQUNuQixDQUFDLENBQUEifQ==