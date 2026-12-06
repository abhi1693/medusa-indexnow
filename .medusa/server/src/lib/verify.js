"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyHostedKey = verifyHostedKey;
const config_1 = require("./config");
async function verifyHostedKey(config, request = fetch) {
    try {
        const result = await request(config.keyLocation, {
            method: "GET",
            redirect: "error",
            cache: "no-store",
            signal: AbortSignal.timeout(10000),
        });
        if (result.status !== 200 || !result.body) {
            await result.body?.cancel();
            throw new config_1.SettingsError("The storefront did not serve the key file with HTTP 200.", 422);
        }
        const reader = result.body.getReader();
        const expected = Buffer.from(config.key, "utf8");
        let offset = 0;
        try {
            for (;;) {
                const { done, value } = await reader.read();
                if (done)
                    break;
                if (value.length > expected.length - offset ||
                    !expected.subarray(offset, offset + value.length).equals(value))
                    throw new config_1.SettingsError("The published file does not contain the saved ownership key.", 422);
                offset += value.length;
            }
            if (offset !== expected.length)
                throw new config_1.SettingsError("The published ownership key is incomplete.", 422);
        }
        finally {
            await reader.cancel();
        }
    }
    catch (error) {
        if (error instanceof config_1.SettingsError)
            throw error;
        throw new config_1.SettingsError("Could not reach the storefront key file.", 502);
    }
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoidmVyaWZ5LmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vc3JjL2xpYi92ZXJpZnkudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7QUFFQSwwQ0ErQ0M7QUFqREQscUNBQTREO0FBRXJELEtBQUssVUFBVSxlQUFlLENBQ25DLE1BQXFCLEVBQ3JCLFVBQXdCLEtBQUs7SUFFN0IsSUFBSSxDQUFDO1FBQ0gsTUFBTSxNQUFNLEdBQUcsTUFBTSxPQUFPLENBQUMsTUFBTSxDQUFDLFdBQVcsRUFBRTtZQUMvQyxNQUFNLEVBQUUsS0FBSztZQUNiLFFBQVEsRUFBRSxPQUFPO1lBQ2pCLEtBQUssRUFBRSxVQUFVO1lBQ2pCLE1BQU0sRUFBRSxXQUFXLENBQUMsT0FBTyxDQUFDLEtBQUssQ0FBQztTQUNuQyxDQUFDLENBQUE7UUFDRixJQUFJLE1BQU0sQ0FBQyxNQUFNLEtBQUssR0FBRyxJQUFJLENBQUMsTUFBTSxDQUFDLElBQUksRUFBRSxDQUFDO1lBQzFDLE1BQU0sTUFBTSxDQUFDLElBQUksRUFBRSxNQUFNLEVBQUUsQ0FBQTtZQUMzQixNQUFNLElBQUksc0JBQWEsQ0FDckIsMERBQTBELEVBQzFELEdBQUcsQ0FDSixDQUFBO1FBQ0gsQ0FBQztRQUNELE1BQU0sTUFBTSxHQUFHLE1BQU0sQ0FBQyxJQUFJLENBQUMsU0FBUyxFQUFFLENBQUE7UUFDdEMsTUFBTSxRQUFRLEdBQUcsTUFBTSxDQUFDLElBQUksQ0FBQyxNQUFNLENBQUMsR0FBRyxFQUFFLE1BQU0sQ0FBQyxDQUFBO1FBQ2hELElBQUksTUFBTSxHQUFHLENBQUMsQ0FBQTtRQUNkLElBQUksQ0FBQztZQUNILFNBQVMsQ0FBQztnQkFDUixNQUFNLEVBQUUsSUFBSSxFQUFFLEtBQUssRUFBRSxHQUFHLE1BQU0sTUFBTSxDQUFDLElBQUksRUFBRSxDQUFBO2dCQUMzQyxJQUFJLElBQUk7b0JBQUUsTUFBSztnQkFDZixJQUNFLEtBQUssQ0FBQyxNQUFNLEdBQUcsUUFBUSxDQUFDLE1BQU0sR0FBRyxNQUFNO29CQUN2QyxDQUFDLFFBQVEsQ0FBQyxRQUFRLENBQUMsTUFBTSxFQUFFLE1BQU0sR0FBRyxLQUFLLENBQUMsTUFBTSxDQUFDLENBQUMsTUFBTSxDQUFDLEtBQUssQ0FBQztvQkFFL0QsTUFBTSxJQUFJLHNCQUFhLENBQ3JCLDhEQUE4RCxFQUM5RCxHQUFHLENBQ0osQ0FBQTtnQkFDSCxNQUFNLElBQUksS0FBSyxDQUFDLE1BQU0sQ0FBQTtZQUN4QixDQUFDO1lBQ0QsSUFBSSxNQUFNLEtBQUssUUFBUSxDQUFDLE1BQU07Z0JBQzVCLE1BQU0sSUFBSSxzQkFBYSxDQUNyQiw0Q0FBNEMsRUFDNUMsR0FBRyxDQUNKLENBQUE7UUFDTCxDQUFDO2dCQUFTLENBQUM7WUFDVCxNQUFNLE1BQU0sQ0FBQyxNQUFNLEVBQUUsQ0FBQTtRQUN2QixDQUFDO0lBQ0gsQ0FBQztJQUFDLE9BQU8sS0FBSyxFQUFFLENBQUM7UUFDZixJQUFJLEtBQUssWUFBWSxzQkFBYTtZQUFFLE1BQU0sS0FBSyxDQUFBO1FBQy9DLE1BQU0sSUFBSSxzQkFBYSxDQUFDLDBDQUEwQyxFQUFFLEdBQUcsQ0FBQyxDQUFBO0lBQzFFLENBQUM7QUFDSCxDQUFDIn0=