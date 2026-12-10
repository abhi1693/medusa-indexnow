"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GET = GET;
const index_1 = require("../../../../index");
async function GET(req, res) {
    res.setHeader("Cache-Control", "no-store");
    const config = await req.scope
        .resolve(index_1.INDEXNOW)
        .activeConfiguration();
    if (!config ||
        req.params.key !== config.key ||
        req.query.origin !== config.origin)
        return res.sendStatus(404);
    return res.type("text/plain").send(config.key);
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicm91dGUuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi8uLi9zcmMvYXBpL2luZGV4bm93L3ZlcmlmaWNhdGlvbi9ba2V5XS9yb3V0ZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOztBQUdBLGtCQVlDO0FBZEQsNkNBQWtFO0FBRTNELEtBQUssVUFBVSxHQUFHLENBQUMsR0FBa0IsRUFBRSxHQUFtQjtJQUMvRCxHQUFHLENBQUMsU0FBUyxDQUFDLGVBQWUsRUFBRSxVQUFVLENBQUMsQ0FBQTtJQUMxQyxNQUFNLE1BQU0sR0FBRyxNQUFNLEdBQUcsQ0FBQyxLQUFLO1NBQzNCLE9BQU8sQ0FBa0IsZ0JBQVEsQ0FBQztTQUNsQyxtQkFBbUIsRUFBRSxDQUFBO0lBQ3hCLElBQ0UsQ0FBQyxNQUFNO1FBQ1AsR0FBRyxDQUFDLE1BQU0sQ0FBQyxHQUFHLEtBQUssTUFBTSxDQUFDLEdBQUc7UUFDN0IsR0FBRyxDQUFDLEtBQUssQ0FBQyxNQUFNLEtBQUssTUFBTSxDQUFDLE1BQU07UUFFbEMsT0FBTyxHQUFHLENBQUMsVUFBVSxDQUFDLEdBQUcsQ0FBQyxDQUFBO0lBQzVCLE9BQU8sR0FBRyxDQUFDLElBQUksQ0FBQyxZQUFZLENBQUMsQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDLEdBQUcsQ0FBQyxDQUFBO0FBQ2hELENBQUMifQ==