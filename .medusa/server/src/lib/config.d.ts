export declare const INDEXNOW = "indexnow";
export type CatalogEntity = "product" | "product_category" | "product_collection";
export declare const defaultSettings: {
    enabled: boolean;
    storefrontUrl: string;
    key: string;
    sitemapPath: string;
    submitExisting: boolean;
    routes: {
        product: string;
        product_category: string;
        product_collection: string;
    };
};
export type Settings = typeof defaultSettings;
export declare class SettingsError extends Error {
    readonly status: number;
    constructor(message: string, status?: number);
}
export declare function siteUrl(origin: string, input: string): string;
export declare function settingsFrom(input: unknown): Settings;
export declare function configuration(settings: Settings): {
    origin: string;
    host: string;
    key: string;
    keyLocation: string;
    sitemap: string;
    submitExisting: boolean;
    routes: {
        product: string;
        product_category: string;
        product_collection: string;
    };
};
export type Configuration = ReturnType<typeof configuration>;
