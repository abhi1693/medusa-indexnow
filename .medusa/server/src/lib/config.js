"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KEY_PATH = exports.INDEXNOW = void 0;
exports.siteUrl = siteUrl;
exports.configuration = configuration;
exports.indexNowPlugins = indexNowPlugins;
exports.INDEXNOW = "indexnow";
exports.KEY_PATH = "/indexnow-key.txt";
function siteUrl(origin, input) {
    const url = new URL(input, origin);
    if (url.origin !== origin || url.username || url.password || url.hash)
        throw new Error("IndexNow URL must belong to the configured storefront");
    return url.href;
}
function configuration(options) {
    const site = new URL(options.storefrontUrl);
    if (site.protocol !== "https:" || site.href !== site.origin + "/")
        throw new Error("IndexNow storefrontUrl must be a public HTTPS origin");
    if (typeof options.key !== "string" ||
        options.key.length < 8 ||
        options.key.length > 128 ||
        /[^A-Za-z0-9-]/.test(options.key))
        throw new Error("IndexNow key must contain 8 to 128 letters, numbers or hyphens");
    const routes = {
        product: "/products/",
        product_category: "/categories/",
        product_collection: "/collections/",
        ...options.routes,
    };
    for (const prefix of Object.values(routes)) {
        if (!prefix.startsWith("/") || !prefix.endsWith("/") || /[?#]/.test(prefix))
            throw new Error("IndexNow route prefixes must be storefront directory paths");
        siteUrl(site.origin, prefix);
    }
    return {
        origin: site.origin,
        host: site.host,
        key: options.key,
        keyLocation: siteUrl(site.origin, exports.KEY_PATH),
        sitemap: siteUrl(site.origin, options.sitemapPath ?? "/sitemap.xml"),
        submitExisting: options.submitExisting === true,
        routes,
    };
}
function indexNowPlugins(env) {
    if (env.INDEXNOW_ENABLED !== "true")
        return [];
    const options = {
        storefrontUrl: env.INDEXNOW_STOREFRONT_URL ?? "",
        key: env.INDEXNOW_KEY ?? "",
    };
    configuration(options);
    return [{ resolve: "@abhi1693/medusa-indexnow", options }];
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlnLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vc3JjL2xpYi9jb25maWcudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBY0EsMEJBS0M7QUFFRCxzQ0FtQ0M7QUFHRCwwQ0FRQztBQW5FWSxRQUFBLFFBQVEsR0FBRyxVQUFVLENBQUE7QUFDckIsUUFBQSxRQUFRLEdBQUcsbUJBQW1CLENBQUE7QUFhM0MsU0FBZ0IsT0FBTyxDQUFDLE1BQWMsRUFBRSxLQUFhO0lBQ25ELE1BQU0sR0FBRyxHQUFHLElBQUksR0FBRyxDQUFDLEtBQUssRUFBRSxNQUFNLENBQUMsQ0FBQTtJQUNsQyxJQUFJLEdBQUcsQ0FBQyxNQUFNLEtBQUssTUFBTSxJQUFJLEdBQUcsQ0FBQyxRQUFRLElBQUksR0FBRyxDQUFDLFFBQVEsSUFBSSxHQUFHLENBQUMsSUFBSTtRQUNuRSxNQUFNLElBQUksS0FBSyxDQUFDLHVEQUF1RCxDQUFDLENBQUE7SUFDMUUsT0FBTyxHQUFHLENBQUMsSUFBSSxDQUFBO0FBQ2pCLENBQUM7QUFFRCxTQUFnQixhQUFhLENBQUMsT0FBZ0I7SUFDNUMsTUFBTSxJQUFJLEdBQUcsSUFBSSxHQUFHLENBQUMsT0FBTyxDQUFDLGFBQWEsQ0FBQyxDQUFBO0lBQzNDLElBQUksSUFBSSxDQUFDLFFBQVEsS0FBSyxRQUFRLElBQUksSUFBSSxDQUFDLElBQUksS0FBSyxJQUFJLENBQUMsTUFBTSxHQUFHLEdBQUc7UUFDL0QsTUFBTSxJQUFJLEtBQUssQ0FBQyxzREFBc0QsQ0FBQyxDQUFBO0lBQ3pFLElBQ0UsT0FBTyxPQUFPLENBQUMsR0FBRyxLQUFLLFFBQVE7UUFDL0IsT0FBTyxDQUFDLEdBQUcsQ0FBQyxNQUFNLEdBQUcsQ0FBQztRQUN0QixPQUFPLENBQUMsR0FBRyxDQUFDLE1BQU0sR0FBRyxHQUFHO1FBQ3hCLGVBQWUsQ0FBQyxJQUFJLENBQUMsT0FBTyxDQUFDLEdBQUcsQ0FBQztRQUVqQyxNQUFNLElBQUksS0FBSyxDQUNiLGdFQUFnRSxDQUNqRSxDQUFBO0lBQ0gsTUFBTSxNQUFNLEdBQUc7UUFDYixPQUFPLEVBQUUsWUFBWTtRQUNyQixnQkFBZ0IsRUFBRSxjQUFjO1FBQ2hDLGtCQUFrQixFQUFFLGVBQWU7UUFDbkMsR0FBRyxPQUFPLENBQUMsTUFBTTtLQUNsQixDQUFBO0lBQ0QsS0FBSyxNQUFNLE1BQU0sSUFBSSxNQUFNLENBQUMsTUFBTSxDQUFDLE1BQU0sQ0FBQyxFQUFFLENBQUM7UUFDM0MsSUFBSSxDQUFDLE1BQU0sQ0FBQyxVQUFVLENBQUMsR0FBRyxDQUFDLElBQUksQ0FBQyxNQUFNLENBQUMsUUFBUSxDQUFDLEdBQUcsQ0FBQyxJQUFJLE1BQU0sQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDO1lBQ3pFLE1BQU0sSUFBSSxLQUFLLENBQ2IsNERBQTRELENBQzdELENBQUE7UUFDSCxPQUFPLENBQUMsSUFBSSxDQUFDLE1BQU0sRUFBRSxNQUFNLENBQUMsQ0FBQTtJQUM5QixDQUFDO0lBQ0QsT0FBTztRQUNMLE1BQU0sRUFBRSxJQUFJLENBQUMsTUFBTTtRQUNuQixJQUFJLEVBQUUsSUFBSSxDQUFDLElBQUk7UUFDZixHQUFHLEVBQUUsT0FBTyxDQUFDLEdBQUc7UUFDaEIsV0FBVyxFQUFFLE9BQU8sQ0FBQyxJQUFJLENBQUMsTUFBTSxFQUFFLGdCQUFRLENBQUM7UUFDM0MsT0FBTyxFQUFFLE9BQU8sQ0FBQyxJQUFJLENBQUMsTUFBTSxFQUFFLE9BQU8sQ0FBQyxXQUFXLElBQUksY0FBYyxDQUFDO1FBQ3BFLGNBQWMsRUFBRSxPQUFPLENBQUMsY0FBYyxLQUFLLElBQUk7UUFDL0MsTUFBTTtLQUNQLENBQUE7QUFDSCxDQUFDO0FBR0QsU0FBZ0IsZUFBZSxDQUFDLEdBQXNCO0lBQ3BELElBQUksR0FBRyxDQUFDLGdCQUFnQixLQUFLLE1BQU07UUFBRSxPQUFPLEVBQUUsQ0FBQTtJQUM5QyxNQUFNLE9BQU8sR0FBWTtRQUN2QixhQUFhLEVBQUUsR0FBRyxDQUFDLHVCQUF1QixJQUFJLEVBQUU7UUFDaEQsR0FBRyxFQUFFLEdBQUcsQ0FBQyxZQUFZLElBQUksRUFBRTtLQUM1QixDQUFBO0lBQ0QsYUFBYSxDQUFDLE9BQU8sQ0FBQyxDQUFBO0lBQ3RCLE9BQU8sQ0FBQyxFQUFFLE9BQU8sRUFBRSwyQkFBMkIsRUFBRSxPQUFPLEVBQUUsQ0FBQyxDQUFBO0FBQzVELENBQUMifQ==