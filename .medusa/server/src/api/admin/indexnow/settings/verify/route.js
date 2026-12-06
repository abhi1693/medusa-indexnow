"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.POST = POST;
const settings_http_1 = require("../../../../../lib/settings-http");
async function POST(req, res) {
    return (0, settings_http_1.changeSettings)(req, res, "verify");
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoicm91dGUuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi8uLi8uLi9zcmMvYXBpL2FkbWluL2luZGV4bm93L3NldHRpbmdzL3ZlcmlmeS9yb3V0ZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOztBQUtBLG9CQUtDO0FBTkQsb0VBQWlFO0FBQzFELEtBQUssVUFBVSxJQUFJLENBQ3hCLEdBQStCLEVBQy9CLEdBQW1CO0lBRW5CLE9BQU8sSUFBQSw4QkFBYyxFQUFDLEdBQUcsRUFBRSxHQUFHLEVBQUUsUUFBUSxDQUFDLENBQUE7QUFDM0MsQ0FBQyJ9