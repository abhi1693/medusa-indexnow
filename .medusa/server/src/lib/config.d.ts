export declare const INDEXNOW = "indexnow";
export declare const KEY_PATH = "/indexnow-key.txt";
export type CatalogEntity = "product" | "product_category" | "product_collection";
export type Options = {
    storefrontUrl: string;
    key: string;
    sitemapPath?: string;
    submitExisting?: boolean;
    routes?: Partial<Record<CatalogEntity, string>>;
};
export declare function siteUrl(origin: string, input: string): string;
export declare function configuration(options: Options): {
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
export declare function indexNowPlugins(env: NodeJS.ProcessEnv): {
    resolve: string;
    options: Options;
}[];
