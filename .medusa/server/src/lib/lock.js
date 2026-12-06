"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.withSettingsLock = withSettingsLock;
const utils_1 = require("@medusajs/framework/utils");
const index_1 = require("../index");
function withSettingsLock(scope, work) {
    const { lockProvider } = scope.resolve(index_1.INDEXNOW);
    return scope
        .resolve(utils_1.Modules.LOCKING)
        .execute("indexnow:configuration", work, {
        provider: lockProvider,
        timeout: 15,
    });
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibG9jay5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL3NyYy9saWIvbG9jay50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOztBQUlBLDRDQVdDO0FBZEQscURBQW1EO0FBQ25ELG9DQUF5RDtBQUV6RCxTQUFnQixnQkFBZ0IsQ0FDOUIsS0FBc0IsRUFDdEIsSUFBc0I7SUFFdEIsTUFBTSxFQUFFLFlBQVksRUFBRSxHQUFHLEtBQUssQ0FBQyxPQUFPLENBQWtCLGdCQUFRLENBQUMsQ0FBQTtJQUNqRSxPQUFPLEtBQUs7U0FDVCxPQUFPLENBQWlCLGVBQU8sQ0FBQyxPQUFPLENBQUM7U0FDeEMsT0FBTyxDQUFDLHdCQUF3QixFQUFFLElBQUksRUFBRTtRQUN2QyxRQUFRLEVBQUUsWUFBWTtRQUN0QixPQUFPLEVBQUUsRUFBRTtLQUNaLENBQUMsQ0FBQTtBQUNOLENBQUMifQ==