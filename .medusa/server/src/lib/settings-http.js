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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2V0dGluZ3MtaHR0cC5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL3NyYy9saWIvc2V0dGluZ3MtaHR0cC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOztBQU9BLHNCQUdDO0FBQ0Qsd0NBd0JDO0FBL0JELG9DQUF5RDtBQUN6RCxxQ0FBd0M7QUFDeEMsaUNBQXlDO0FBQ3pDLFNBQWdCLEtBQUssQ0FBQyxHQUErQixFQUFFLEdBQW1CO0lBQ3hFLEdBQUcsQ0FBQyxTQUFTLENBQUMsZUFBZSxFQUFFLG1CQUFtQixDQUFDLENBQUE7SUFDbkQsT0FBTyxHQUFHLENBQUMsWUFBWSxFQUFFLFVBQVUsS0FBSyxNQUFNLElBQUksQ0FBQyxDQUFDLEdBQUcsQ0FBQyxZQUFZLENBQUMsUUFBUSxDQUFBO0FBQy9FLENBQUM7QUFDTSxLQUFLLFVBQVUsY0FBYyxDQUNsQyxHQUErQixFQUMvQixHQUFtQixFQUNuQixNQUF5QjtJQUV6QixJQUFJLENBQUMsS0FBSyxDQUFDLEdBQUcsRUFBRSxHQUFHLENBQUM7UUFBRSxPQUFPLEdBQUcsQ0FBQyxVQUFVLENBQUMsR0FBRyxDQUFDLENBQUE7SUFDaEQsTUFBTSxPQUFPLEdBQUcsR0FBRyxDQUFDLEtBQUssQ0FBQyxPQUFPLENBQWtCLGdCQUFRLENBQUMsQ0FBQTtJQUM1RCxJQUFJLE9BQU8sQ0FBQyxTQUFTLElBQUksQ0FBQyxDQUFDLE1BQU0sT0FBTyxDQUFDLFNBQVMsQ0FBQyxHQUFHLENBQUMsQ0FBQztRQUN0RCxPQUFPLEdBQUcsQ0FBQyxVQUFVLENBQUMsR0FBRyxDQUFDLENBQUE7SUFDNUIsSUFBSSxDQUFDO1FBQ0gsT0FBTyxHQUFHLENBQUMsSUFBSSxDQUNiLE1BQU0sSUFBQSx1QkFBZ0IsRUFBQyxHQUFHLENBQUMsS0FBSyxFQUFFLEtBQUssSUFBSSxFQUFFLENBQzNDLE1BQU0sS0FBSyxRQUFRO1lBQ2pCLENBQUMsQ0FBQyxPQUFPLENBQUMsY0FBYyxDQUNuQixHQUFHLENBQUMsSUFBMEMsRUFBRSxRQUFRLElBQUksQ0FBQyxDQUFDLENBQ2hFO1lBQ0gsQ0FBQyxDQUFDLE9BQU8sQ0FBQyxZQUFZLENBQUMsR0FBRyxDQUFDLElBQUksRUFBRSxHQUFHLENBQUMsWUFBWSxDQUFDLFFBQVEsQ0FBQyxDQUM5RCxDQUNGLENBQUE7SUFDSCxDQUFDO0lBQUMsT0FBTyxLQUFLLEVBQUUsQ0FBQztRQUNmLElBQUksS0FBSyxZQUFZLHNCQUFhO1lBQ2hDLE9BQU8sR0FBRyxDQUFDLE1BQU0sQ0FBQyxLQUFLLENBQUMsTUFBTSxDQUFDLENBQUMsSUFBSSxDQUFDLEVBQUUsT0FBTyxFQUFFLEtBQUssQ0FBQyxPQUFPLEVBQUUsQ0FBQyxDQUFBO1FBQ2xFLE1BQU0sS0FBSyxDQUFBO0lBQ2IsQ0FBQztBQUNILENBQUMifQ==