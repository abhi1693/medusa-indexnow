"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
exports.default = notifyIndexNow;
const utils_1 = require("@medusajs/framework/utils");
const index_1 = require("../index");
const reconcile_1 = require("../lib/reconcile");
async function notifyIndexNow(container) {
    const service = container.resolve(index_1.INDEXNOW);
    await container
        .resolve(utils_1.Modules.LOCKING)
        .execute("indexnow:" + service.config.origin, () => (0, reconcile_1.reconcile)(service), {
        timeout: 1,
    });
}
exports.config = { name: "notify-indexnow", schedule: "*/5 * * * *" };
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibm90aWZ5LWluZGV4bm93LmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vc3JjL2pvYnMvbm90aWZ5LWluZGV4bm93LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7OztBQUtBLGlDQU9DO0FBWEQscURBQW1EO0FBQ25ELG9DQUF5RDtBQUN6RCxnREFBNEM7QUFFN0IsS0FBSyxVQUFVLGNBQWMsQ0FBQyxTQUEwQjtJQUNyRSxNQUFNLE9BQU8sR0FBRyxTQUFTLENBQUMsT0FBTyxDQUFrQixnQkFBUSxDQUFDLENBQUE7SUFDNUQsTUFBTSxTQUFTO1NBQ1osT0FBTyxDQUFpQixlQUFPLENBQUMsT0FBTyxDQUFDO1NBQ3hDLE9BQU8sQ0FBQyxXQUFXLEdBQUcsT0FBTyxDQUFDLE1BQU0sQ0FBQyxNQUFNLEVBQUUsR0FBRyxFQUFFLENBQUMsSUFBQSxxQkFBUyxFQUFDLE9BQU8sQ0FBQyxFQUFFO1FBQ3RFLE9BQU8sRUFBRSxDQUFDO0tBQ1gsQ0FBQyxDQUFBO0FBQ04sQ0FBQztBQUNZLFFBQUEsTUFBTSxHQUFHLEVBQUUsSUFBSSxFQUFFLGlCQUFpQixFQUFFLFFBQVEsRUFBRSxhQUFhLEVBQUUsQ0FBQSJ9