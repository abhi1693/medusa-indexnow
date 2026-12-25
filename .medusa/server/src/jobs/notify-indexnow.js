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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibm90aWZ5LWluZGV4bm93LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9zcmMvam9icy9ub3RpZnktaW5kZXhub3cudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7OztBQUNBLHNDQUE4QztBQUM5QyxvQ0FBeUQ7QUFDekQsZ0RBQTRDO0FBRTdCLEtBQUsseUJBQXlCLFNBQTBCO0lBQ3JFLE1BQU0sT0FBTyxHQUFHLFNBQVMsQ0FBQyxPQUFPLENBQWtCLGdCQUFRLENBQUMsQ0FBQTtJQUM1RCxNQUFNLElBQUEsdUJBQWdCLEVBQUMsU0FBUyxFQUFFLEdBQUcsRUFBRSxDQUFDLElBQUEscUJBQVMsRUFBQyxPQUFPLENBQUMsQ0FBQyxDQUFBO0FBQzdELENBQUM7QUFDWSxRQUFBLE1BQU0sR0FBRyxFQUFFLElBQUksRUFBRSxpQkFBaUIsRUFBRSxRQUFRLEVBQUUsYUFBYSxFQUFFLENBQUEifQ==