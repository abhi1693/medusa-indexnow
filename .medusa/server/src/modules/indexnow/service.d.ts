import type { Context } from "@medusajs/framework/types";
import { type Options } from "../../lib/config";
declare const IndexnowService_base: import("@medusajs/framework/utils").MedusaServiceReturnType<import("@medusajs/framework/utils").ModelConfigurationsToConfigTemplate<{
    readonly IndexnowSite: import("@medusajs/framework/utils").DmlEntity<import("@medusajs/framework/utils").DMLEntitySchemaBuilder<{
        id: import("@medusajs/framework/utils").PrimaryKeyModifier<string, import("@medusajs/framework/utils").TextProperty>;
        pages: import("@medusajs/framework/utils").TextProperty;
        retry_at: import("@medusajs/framework/utils").NullableModifier<Date, import("@medusajs/framework/utils").DateTimeProperty>;
    }>, "indexnow_site">;
    readonly IndexnowChange: import("@medusajs/framework/utils").DmlEntity<import("@medusajs/framework/utils").DMLEntitySchemaBuilder<{
        id: import("@medusajs/framework/utils").PrimaryKeyModifier<string, import("@medusajs/framework/utils").IdProperty>;
        site_id: import("@medusajs/framework/utils").TextProperty;
        url: import("@medusajs/framework/utils").TextProperty;
        subject: import("@medusajs/framework/utils").NullableModifier<string, import("@medusajs/framework/utils").TextProperty>;
    }>, "indexnow_change">;
}>>;
export default class IndexnowService extends IndexnowService_base {
    readonly config: {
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
    constructor(container: Record<string, unknown>, options: Options);
    acknowledge(id: string, pages: string, receipts: string[], context?: Context): Promise<void>;
    notify(paths: string[], subject?: string): Promise<void>;
}
export {};
