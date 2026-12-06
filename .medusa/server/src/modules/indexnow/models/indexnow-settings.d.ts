export declare const IndexnowSettings: import("@medusajs/framework/utils").DmlEntity<import("@medusajs/framework/utils").DMLEntitySchemaBuilder<{
    id: import("@medusajs/framework/utils").PrimaryKeyModifier<string, import("@medusajs/framework/utils").TextProperty>;
    verified_at: import("@medusajs/framework/utils").NullableModifier<Date, import("@medusajs/framework/utils").DateTimeProperty>;
    updated_by: import("@medusajs/framework/utils").NullableModifier<string, import("@medusajs/framework/utils").TextProperty>;
    revision: import("@medusajs/framework/utils").NumberProperty;
    data: import("@medusajs/framework/utils").JSONProperty<NoInfer<Record<string, unknown>>>;
}>, "indexnow_settings">;
