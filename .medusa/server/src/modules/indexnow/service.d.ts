import type { AuthenticatedMedusaRequest } from "@medusajs/framework/http";
import type { EntityManager } from "@medusajs/framework/mikro-orm/postgresql";
import type { Context } from "@medusajs/framework/types";
import { type Configuration } from "../../lib/config";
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
    readonly IndexnowSettings: import("@medusajs/framework/utils").DmlEntity<import("@medusajs/framework/utils").DMLEntitySchemaBuilder<{
        id: import("@medusajs/framework/utils").PrimaryKeyModifier<string, import("@medusajs/framework/utils").TextProperty>;
        verified_at: import("@medusajs/framework/utils").NullableModifier<Date, import("@medusajs/framework/utils").DateTimeProperty>;
        updated_by: import("@medusajs/framework/utils").NullableModifier<string, import("@medusajs/framework/utils").TextProperty>;
        revision: import("@medusajs/framework/utils").NumberProperty;
        data: import("@medusajs/framework/utils").JSONProperty<NoInfer<Record<string, unknown>>>;
    }>, "indexnow_settings">;
}>>;
export default class IndexnowService extends IndexnowService_base {
    private readonly manager;
    private readonly developmentHttpOrigins;
    readonly canManage?: (req: AuthenticatedMedusaRequest) => Promise<boolean>;
    readonly lockProvider?: string;
    constructor(container: Record<string, unknown> & {
        manager: EntityManager;
    }, options?: {
        lockProvider?: string;
        developmentHttpOrigins?: string[];
        canManage?: (req: AuthenticatedMedusaRequest) => Promise<boolean>;
    });
    private allowsOrigin;
    private requireAllowedOrigin;
    readSettings(): Promise<{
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
        revision: number;
        verifiedAt: string | null;
    }>;
    activeConfiguration(): Promise<{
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
    } | null>;
    saveSettings(input: unknown, actor: string): Promise<{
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
        revision: number;
        verifiedAt: null;
    }>;
    verifySettings(revision: number): Promise<{
        verifiedAt: string;
        revision: number;
    }>;
    acknowledge(id: string, pages: string, receipts: string[], context?: Context): Promise<void>;
    notify(paths: string[], subject?: string): Promise<void>;
    queueChanges(config: Configuration, paths: string[], subject?: string): Promise<void>;
}
export {};
