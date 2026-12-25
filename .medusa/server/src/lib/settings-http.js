"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.staff = staff;
exports.changeSettings = changeSettings;
const index_1 = require("../index");
const config_1 = require("./config");
const lock_1 = require("./lock");
function staff(req, res) {
    res.setHeader("Cache-Control", "private, no-store");
    return req.auth_context?.actor_type === "user" && !!req.auth_context.actor_id;
}
async function changeSettings(req, res, action) {
    if (!staff(req, res))
        return res.sendStatus(403);
    const service = req.scope.resolve(index_1.INDEXNOW);
    if (service.canManage && !(await service.canManage(req)))
        return res.sendStatus(403);
    try {
        return res.json(await (0, lock_1.withSettingsLock)(req.scope, async () => action === "verify"
            ? service.verifySettings(req.body?.revision ?? -1)
            : service.saveSettings(req.body, req.auth_context.actor_id)));
    }
    catch (error) {
        if (error instanceof config_1.SettingsError)
            return res.status(error.status).json({ message: error.message });
        throw error;
    }
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2V0dGluZ3MtaHR0cC5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vc3JjL2xpYi9zZXR0aW5ncy1odHRwLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7Ozs7QUFJQSxvQ0FBeUQ7QUFDekQscUNBQXdDO0FBQ3hDLGlDQUF5QztBQUN6QyxlQUFzQixHQUErQixFQUFFLEdBQW1CO0lBQ3hFLEdBQUcsQ0FBQyxTQUFTLENBQUMsZUFBZSxFQUFFLG1CQUFtQixDQUFDLENBQUE7SUFDbkQsT0FBTyxHQUFHLENBQUMsWUFBWSxFQUFFLFVBQVUsS0FBSyxNQUFNLElBQUksQ0FBQyxDQUFDLEdBQUcsQ0FBQyxZQUFZLENBQUMsUUFBUSxDQUFBO0FBQy9FLENBQUM7QUFDTSxLQUFLLHlCQUNWLEdBQStCLEVBQy9CLEdBQW1CLEVBQ25CLE1BQXlCO0lBRXpCLElBQUksQ0FBQyxLQUFLLENBQUMsR0FBRyxFQUFFLEdBQUcsQ0FBQztRQUFFLE9BQU8sR0FBRyxDQUFDLFVBQVUsQ0FBQyxHQUFHLENBQUMsQ0FBQTtJQUNoRCxNQUFNLE9BQU8sR0FBRyxHQUFHLENBQUMsS0FBSyxDQUFDLE9BQU8sQ0FBa0IsZ0JBQVEsQ0FBQyxDQUFBO0lBQzVELElBQUksT0FBTyxDQUFDLFNBQVMsSUFBSSxDQUFDLENBQUMsTUFBTSxPQUFPLENBQUMsU0FBUyxDQUFDLEdBQUcsQ0FBQyxDQUFDO1FBQ3RELE9BQU8sR0FBRyxDQUFDLFVBQVUsQ0FBQyxHQUFHLENBQUMsQ0FBQTtJQUM1QixJQUFJLENBQUM7UUFDSCxPQUFPLEdBQUcsQ0FBQyxJQUFJLENBQ2IsTUFBTSxJQUFBLHVCQUFnQixFQUFDLEdBQUcsQ0FBQyxLQUFLLEVBQUUsS0FBSyxJQUFJLEVBQUUsQ0FDM0MsTUFBTSxLQUFLLFFBQVE7WUFDakIsQ0FBQyxDQUFDLE9BQU8sQ0FBQyxjQUFjLENBQ25CLEdBQUcsQ0FBQyxJQUEwQyxFQUFFLFFBQVEsSUFBSSxDQUFDLENBQUMsQ0FDaEU7WUFDSCxDQUFDLENBQUMsT0FBTyxDQUFDLFlBQVksQ0FBQyxHQUFHLENBQUMsSUFBSSxFQUFFLEdBQUcsQ0FBQyxZQUFZLENBQUMsUUFBUSxDQUFDLENBQzlELENBQ0YsQ0FBQTtJQUNILENBQUM7SUFBQyxPQUFPLEtBQUssRUFBRSxDQUFDO1FBQ2YsSUFBSSxLQUFLLFlBQVksc0JBQWE7WUFDaEMsT0FBTyxHQUFHLENBQUMsTUFBTSxDQUFDLEtBQUssQ0FBQyxNQUFNLENBQUMsQ0FBQyxJQUFJLENBQUMsRUFBRSxPQUFPLEVBQUUsS0FBSyxDQUFDLE9BQU8sRUFBRSxDQUFDLENBQUE7UUFDbEUsTUFBTSxLQUFLLENBQUE7SUFDYixDQUFDO0FBQ0gsQ0FBQyJ9