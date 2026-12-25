"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SettingsError = exports.defaultSettings = exports.INDEXNOW = void 0;
exports.siteUrl = siteUrl;
exports.settingsFrom = settingsFrom;
exports.configuration = configuration;
exports.INDEXNOW = "indexnow";
exports.defaultSettings = {
    enabled: false,
    storefrontUrl: "",
    key: "",
    sitemapPath: "/sitemap.xml",
    submitExisting: false,
    routes: {
        product: "/products/",
        product_category: "/categories/",
        product_collection: "/collections/",
    },
};
class SettingsError extends Error {
    status;
    constructor(message, status = 400) {
        super(message);
        this.status = status;
    }
}
exports.SettingsError = SettingsError;
function siteUrl(origin, input) {
    const url = new URL(input, origin);
    if (url.origin !== origin || url.username || url.password || url.hash)
        throw new SettingsError("IndexNow URL must belong to the configured storefront");
    return url.href;
}
function requiredString(value) {
    if (typeof value !== "string")
        throw new SettingsError("Invalid IndexNow settings");
    return value.trim();
}
function path(value, directory) {
    const input = requiredString(value);
    if (!input.startsWith("/") ||
        input.startsWith("//") ||
        /[?#\\\s]/.test(input) ||
        new URL(input, "https://example.org").pathname !== input ||
        (directory && !input.endsWith("/")))
        throw new SettingsError(directory
            ? "Route prefixes must start and end with a slash."
            : "Enter a storefront sitemap path starting with a slash.");
    return input;
}
function settingsFrom(input) {
    if (!input || typeof input !== "object")
        throw new SettingsError("Invalid IndexNow settings");
    const data = input;
    if (typeof data.enabled !== "boolean" ||
        typeof data.submitExisting !== "boolean")
        throw new SettingsError("Invalid IndexNow switches.");
    let storefrontUrl = requiredString(data.storefrontUrl);
    if (storefrontUrl || data.enabled) {
        if (!/^https?:\/\/[^/?#@\\\s]+\/?$/i.test(storefrontUrl) ||
            !URL.canParse(storefrontUrl))
            throw new SettingsError("Enter the storefront origin without a path.");
        storefrontUrl = new URL(storefrontUrl).origin;
    }
    const key = requiredString(data.key);
    if ((key || data.enabled) && !/^[A-Za-z0-9-]{8,128}$/.test(key))
        throw new SettingsError("The ownership key must contain 8 to 128 letters, numbers or hyphens.");
    return {
        enabled: data.enabled,
        storefrontUrl,
        key,
        submitExisting: data.submitExisting,
        sitemapPath: path(data.sitemapPath, false),
        routes: {
            product: path(data.routes?.product, true),
            product_category: path(data.routes?.product_category, true),
            product_collection: path(data.routes?.product_collection, true),
        },
    };
}
function configuration(settings) {
    const { storefrontUrl: origin, key, sitemapPath, submitExisting, routes, } = settings;
    return {
        origin,
        host: new URL(origin).host,
        key,
        keyLocation: siteUrl(origin, "/" + key + ".txt"),
        sitemap: siteUrl(origin, sitemapPath),
        submitExisting,
        routes,
    };
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlnLmpzIiwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9zcmMvbGliL2NvbmZpZy50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7QUFBYSxRQUFBLFFBQVEsR0FBRyxVQUFVLENBQUE7QUFJckIsUUFBQSxlQUFlLEdBQUc7SUFDN0IsT0FBTyxFQUFFLEtBQUs7SUFDZCxhQUFhLEVBQUUsRUFBRTtJQUNqQixHQUFHLEVBQUUsRUFBRTtJQUNQLFdBQVcsRUFBRSxjQUFjO0lBQzNCLGNBQWMsRUFBRSxLQUFLO0lBQ3JCLE1BQU0sRUFBRTtRQUNOLE9BQU8sRUFBRSxZQUFZO1FBQ3JCLGdCQUFnQixFQUFFLGNBQWM7UUFDaEMsa0JBQWtCLEVBQUUsZUFBZTtLQUNwQztDQUNGLENBQUE7QUFFRCxtQkFBMkIsU0FBUSxLQUFLO0lBRzNCLE1BQU07SUFGakIsWUFDRSxPQUFlLEVBQ04sTUFBTSxHQUFHLEdBQUc7UUFFckIsS0FBSyxDQUFDLE9BQU8sQ0FBQyxDQUFBO3NCQUZMLE1BQU07SUFHakIsQ0FBQztDQUNGOztBQUVELGlCQUF3QixNQUFjLEVBQUUsS0FBYTtJQUNuRCxNQUFNLEdBQUcsR0FBRyxJQUFJLEdBQUcsQ0FBQyxLQUFLLEVBQUUsTUFBTSxDQUFDLENBQUE7SUFDbEMsSUFBSSxHQUFHLENBQUMsTUFBTSxLQUFLLE1BQU0sSUFBSSxHQUFHLENBQUMsUUFBUSxJQUFJLEdBQUcsQ0FBQyxRQUFRLElBQUksR0FBRyxDQUFDLElBQUk7UUFDbkUsTUFBTSxJQUFJLGFBQWEsQ0FDckIsdURBQXVELENBQ3hELENBQUE7SUFDSCxPQUFPLEdBQUcsQ0FBQyxJQUFJLENBQUE7QUFDakIsQ0FBQztBQUNELFNBQVMsY0FBYyxDQUFDLEtBQWM7SUFDcEMsSUFBSSxPQUFPLEtBQUssS0FBSyxRQUFRO1FBQzNCLE1BQU0sSUFBSSxhQUFhLENBQUMsMkJBQTJCLENBQUMsQ0FBQTtJQUN0RCxPQUFPLEtBQUssQ0FBQyxJQUFJLEVBQUUsQ0FBQTtBQUNyQixDQUFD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