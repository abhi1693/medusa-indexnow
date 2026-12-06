"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GET = GET;
exports.POST = POST;
const index_1 = require("../../../../index");
const settings_http_1 = require("../../../../lib/settings-http");
async function GET(req, res) {
    if (!(0, settings_http_1.staff)(req, res))
        return res.sendStatus(403);
    const service = req.scope.resolve(index_1.INDEXNOW);
    return res.json({
        ...(await service.readSettings()),
        canManage: service.canManage ? await service.canManage(req) : true,
    });
}
async function POST(req, res) {
    return (0, settings_http_1.changeSettings)(req, res, "save");
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicm91dGUuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi8uLi9zcmMvYXBpL2FkbWluL2luZGV4bm93L3NldHRpbmdzL3JvdXRlLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7O0FBT0Esa0JBVUM7QUFDRCxvQkFLQztBQW5CRCw2Q0FBa0U7QUFDbEUsaUVBQXFFO0FBRTlELEtBQUssVUFBVSxHQUFHLENBQ3ZCLEdBQStCLEVBQy9CLEdBQW1CO0lBRW5CLElBQUksQ0FBQyxJQUFBLHFCQUFLLEVBQUMsR0FBRyxFQUFFLEdBQUcsQ0FBQztRQUFFLE9BQU8sR0FBRyxDQUFDLFVBQVUsQ0FBQyxHQUFHLENBQUMsQ0FBQTtJQUNoRCxNQUFNLE9BQU8sR0FBRyxHQUFHLENBQUMsS0FBSyxDQUFDLE9BQU8sQ0FBa0IsZ0JBQVEsQ0FBQyxDQUFBO0lBQzVELE9BQU8sR0FBRyxDQUFDLElBQUksQ0FBQztRQUNkLEdBQUcsQ0FBQyxNQUFNLE9BQU8sQ0FBQyxZQUFZLEVBQUUsQ0FBQztRQUNqQyxTQUFTLEVBQUUsT0FBTyxDQUFDLFNBQVMsQ0FBQyxDQUFDLENBQUMsTUFBTSxPQUFPLENBQUMsU0FBUyxDQUFDLEdBQUcsQ0FBQyxDQUFDLENBQUMsQ0FBQyxJQUFJO0tBQ25FLENBQUMsQ0FBQTtBQUNKLENBQUM7QUFDTSxLQUFLLFVBQVUsSUFBSSxDQUN4QixHQUErQixFQUMvQixHQUFtQjtJQUVuQixPQUFPLElBQUEsOEJBQWMsRUFBQyxHQUFHLEVBQUUsR0FBRyxFQUFFLE1BQU0sQ0FBQyxDQUFBO0FBQ3pDLENBQUMifQ==