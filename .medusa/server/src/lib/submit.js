"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubmissionError = void 0;
exports.submit = submit;
const config_1 = require("./config");
class SubmissionError extends Error {
    status;
    retryAt;
    constructor(status, retryAt) {
        super("IndexNow returned HTTP " + status);
        this.status = status;
        this.retryAt = retryAt;
    }
}
exports.SubmissionError = SubmissionError;
async function submit(config, urls, request = fetch) {
    const urlList = [...new Set(urls.map((url) => (0, config_1.siteUrl)(config.origin, url)))];
    if (!urlList.length || urlList.length > 10000)
        throw new Error("Invalid IndexNow batch size");
    const { host, key, keyLocation } = config;
    const response = await request("https://api.indexnow.org/indexnow", {
        method: "POST",
        redirect: "error",
        signal: AbortSignal.timeout(10000),
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({ host, key, keyLocation, urlList }),
    });
    await response.body?.cancel();
    if (response.status === 200 || response.status === 202)
        return;
    const now = Date.now(), header = response.headers.get("retry-after");
    const delay = header && /^\d+$/.test(header)
        ? now + Number(header) * 1000
        : Date.parse(header || "");
    const fallback = response.status === 429 || (response.status >= 400 && response.status < 500)
        ? 3600000
        : 300000;
    const retryAt = Number.isFinite(delay) && delay > now ? delay : now + fallback;
    throw new SubmissionError(response.status, new Date(Math.min(retryAt, 8640000000000000)));
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic3VibWl0LmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9zcmMvbGliL3N1Ym1pdC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7O0FBQ0EscUNBQWtDO0FBRWxDLHFCQUE2QixTQUFRLEtBQUs7SUFFN0IsTUFBTTtJQUNOLE9BQU87SUFGbEIsWUFDVyxNQUFjLEVBQ2QsT0FBYTtRQUV0QixLQUFLLENBQUMseUJBQXlCLEdBQUcsTUFBTSxDQUFDLENBQUE7c0JBSGhDLE1BQU07dUJBQ04sT0FBTztJQUdsQixDQUFDO0NBQ0Y7O0FBRU0sS0FBSyxpQkFDVixNQUFxQixFQUNyQixJQUFjLEVBQ2QsT0FBTyxHQUFpQixLQUFLO0lBRTdCLE1BQU0sT0FBTyxHQUFHLENBQUMsR0FBRyxJQUFJLEdBQUcsQ0FBQyxJQUFJLENBQUMsR0FBRyxDQUFDLENBQUMsR0FBRyxFQUFFLEVBQUUsQ0FBQyxJQUFBLGdCQUFPLEVBQUMsTUFBTSxDQUFDLE1BQU0sRUFBRSxHQUFHLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FBQTtJQUM1RSxJQUFJLENBQUMsT0FBTyxDQUFDLE1BQU0sSUFBSSxPQUFPLENBQUMsTUFBTSxHQUFHLEtBQUs7UUFDM0MsTUFBTSxJQUFJLEtBQUssQ0FBQyw2QkFBNkIsQ0FBQyxDQUFBO0lBQ2hELE1BQU0sRUFBRSxJQUFJLEVBQUUsR0FBRyxFQUFFLFdBQVcsRUFBRSxHQUFHLE1BQU0sQ0FBQTtJQUN6QyxNQUFNLFFBQVEsR0FBRyxNQUFNLE9BQU8sQ0FBQyxtQ0FBbUMsRUFBRTtRQUNsRSxNQUFNLEVBQUUsTUFBTTtRQUNkLFFBQVEsRUFBRSxPQUFPO1FBQ2pCLE1BQU0sRUFBRSxXQUFXLENBQUMsT0FBTyxDQUFDLEtBQUssQ0FBQztRQUNsQyxPQUFPLEVBQUUsRUFBRSxjQUFjLEVBQUUsaUNBQWlDLEVBQUU7UUFDOUQsSUFBSSxFQUFFLElBQUksQ0FBQyxTQUFTLENBQUMsRUFBRSxJQUFJLEVBQUUsR0FBRyxFQUFFLFdBQVcsRUFBRSxPQUFPLEVBQUUsQ0FBQztLQUMxRCxDQUFDLENBQUE7SUFDRixNQUFNLFFBQVEsQ0FBQyxJQUFJLEVBQUUsTUFBTSxFQUFFLENBQUE7SUFDN0IsSUFBSSxRQUFRLENBQUMsTUFBTSxLQUFLLEdBQUcsSUFBSSxRQUFRLENBQUMsTUFBTSxLQUFLLEdBQUc7UUFBRSxPQUFNO0lBQzlELE1BQU0sR0FBRyxHQUFHLElBQUksQ0FBQyxHQUFHLEVBQUUsRUFDcEIsTUFBTSxHQUFHLFFBQVEsQ0FBQyxPQUFPLENBQUMsR0FBRyxDQUFDLGFBQWEsQ0FBQyxDQUFBO0lBQzlDLE1BQU0sS0FBSyxHQUNULE1BQU0sSUFBSSxPQUFPLENBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQztRQUM1QixDQUFDLENBQUMsR0FBRyxHQUFHLE1BQU0sQ0FBQyxNQUFNLENBQUMsR0FBRyxJQUFJO1FBQzdCLENBQUMsQ0FBQyxJQUFJLENBQUMsS0FBSyxDQUFDLE1BQU0sSUFBSSxFQUFFLENBQUMsQ0FBQTtJQUM5QixNQUFNLFFBQVEsR0FDWixRQUFRLENBQUMsTUFBTSxLQUFLLEdBQUcsSUFBSSxDQUFDLFFBQVEsQ0FBQyxNQUFNLElBQUksR0FBRyxJQUFJLFFBQVEsQ0FBQyxNQUFNLEdBQUcsR0FBRyxDQUFDO1FBQzFFLENBQUMsQ0FBQyxPQUFPO1FBQ1QsQ0FBQyxDQUFDLE1BQU0sQ0FBQTtJQUNaLE1BQU0sT0FBTyxHQUFHLE1BQU0sQ0FBQyxRQUFRLENBQUMsS0FBSyxDQUFDLElBQUksS0FBSyxHQUFHLEdBQUcsQ0FBQyxDQUFDLENBQUMsS0FBSyxDQUFDLENBQUMsQ0FBQyxHQUFHLEdBQUcsUUFBUSxDQUFBO0lBQzlFLE1BQU0sSUFBSSxlQUFlLENBQ3ZCLFFBQVEsQ0FBQyxNQUFNLEVBQ2YsSUFBSSxJQUFJLENBQUMsSUFBSSxDQUFDLEdBQUcsQ0FBQyxPQUFPLEVBQUUsZ0JBQWdCLENBQUMsQ0FBQyxDQUM5QyxDQUFBO0FBQ0gsQ0FBQyJ9