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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY29uZmlnLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vc3JjL2xpYi9jb25maWcudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBNEJBLDBCQU9DO0FBc0JELG9DQW1DQztBQUNELHNDQWlCQztBQTlHWSxRQUFBLFFBQVEsR0FBRyxVQUFVLENBQUE7QUFNckIsUUFBQSxlQUFlLEdBQUc7SUFDN0IsT0FBTyxFQUFFLEtBQUs7SUFDZCxhQUFhLEVBQUUsRUFBRTtJQUNqQixHQUFHLEVBQUUsRUFBRTtJQUNQLFdBQVcsRUFBRSxjQUFjO0lBQzNCLGNBQWMsRUFBRSxLQUFLO0lBQ3JCLE1BQU0sRUFBRTtRQUNOLE9BQU8sRUFBRSxZQUFZO1FBQ3JCLGdCQUFnQixFQUFFLGNBQWM7UUFDaEMsa0JBQWtCLEVBQUUsZUFBZTtLQUNwQztDQUNGLENBQUE7QUFFRCxNQUFhLGFBQWMsU0FBUSxLQUFLO0lBRzNCO0lBRlgsWUFDRSxPQUFlLEVBQ04sU0FBUyxHQUFHO1FBRXJCLEtBQUssQ0FBQyxPQUFPLENBQUMsQ0FBQTtRQUZMLFdBQU0sR0FBTixNQUFNLENBQU07SUFHdkIsQ0FBQztDQUNGO0FBUEQsc0NBT0M7QUFFRCxTQUFnQixPQUFPLENBQUMsTUFBYyxFQUFFLEtBQWE7SUFDbkQsTUFBTSxHQUFHLEdBQUcsSUFBSSxHQUFHLENBQUMsS0FBSyxFQUFFLE1BQU0sQ0FBQyxDQUFBO0lBQ2xDLElBQUksR0FBRyxDQUFDLE1BQU0sS0FBSyxNQUFNLElBQUksR0FBRyxDQUFDLFFBQVEsSUFBSSxHQUFHLENBQUMsUUFBUSxJQUFJLEdBQUcsQ0FBQyxJQUFJO1FBQ25FLE1BQU0sSUFBSSxhQUFhLENBQ3JCLHVEQUF1RCxDQUN4RCxDQUFBO0lBQ0gsT0FBTyxHQUFHLENBQUMsSUFBSSxDQUFBO0FBQ2pCLENBQUM7QUFDRCxTQUFTLGNBQWMsQ0FBQyxLQUFjO0lBQ3BDLElBQUksT0FBTyxLQUFLLEtBQUssUUFBUTtRQUMzQixNQUFNLElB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