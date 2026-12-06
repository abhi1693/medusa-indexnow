"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
exports.default = notifyIndexNow;
const lock_1 = require("../lib/lock");
const index_1 = require("../index");
const reconcile_1 = require("../lib/reconcile");
async function notifyIndexNow(container) {
    const service = container.resolve(index_1.INDEXNOW);
    await (0, lock_1.withSettingsLock)(container, () => (0, reconcile_1.reconcile)(service));
}
exports.config = { name: "notify-indexnow", schedule: "*/5 * * * *" };
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibm90aWZ5LWluZGV4bm93LmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vc3JjL2pvYnMvbm90aWZ5LWluZGV4bm93LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7OztBQUtBLGlDQUdDO0FBUEQsc0NBQThDO0FBQzlDLG9DQUF5RDtBQUN6RCxnREFBNEM7QUFFN0IsS0FBSyxVQUFVLGNBQWMsQ0FBQyxTQUEwQjtJQUNyRSxNQUFNLE9BQU8sR0FBRyxTQUFTLENBQUMsT0FBTyxDQUFrQixnQkFBUSxDQUFDLENBQUE7SUFDNUQsTUFBTSxJQUFBLHVCQUFnQixFQUFDLFNBQVMsRUFBRSxHQUFHLEVBQUUsQ0FBQyxJQUFBLHFCQUFTLEVBQUMsT0FBTyxDQUFDLENBQUMsQ0FBQTtBQUM3RCxDQUFDO0FBQ1ksUUFBQSxNQUFNLEdBQUcsRUFBRSxJQUFJLEVBQUUsaUJBQWlCLEVBQUUsUUFBUSxFQUFFLGFBQWEsRUFBRSxDQUFBIn0=