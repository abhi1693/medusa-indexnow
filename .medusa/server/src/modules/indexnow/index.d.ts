import IndexnowService from "./service";
declare const _default: import("@medusajs/types").ModuleExports<typeof IndexnowService> & {
    linkable: {
        readonly indexnowChange: {
            toJSON: () => {
                serviceName: "indexnow";
                field: "indexnowChange";
                linkable: "indexnow_change_id";
                primaryKey: "id";
            };
            id: {
                serviceName: "indexnow";
                field: "indexnowChange";
                linkable: "indexnow_change_id";
                primaryKey: "id";
            };
        };
        readonly indexnowSettings: {
            toJSON: () => {
                serviceName: "indexnow";
                field: "indexnowSettings";
                linkable: "indexnow_settings_id";
                primaryKey: "id";
            };
            id: {
                serviceName: "indexnow";
                field: "indexnowSettings";
                linkable: "indexnow_settings_id";
                primaryKey: "id";
            };
        };
        readonly indexnowSite: {
            toJSON: () => {
                serviceName: "indexnow";
                field: "indexnowSite";
                linkable: "indexnow_site_id";
                primaryKey: "id";
            };
            id: {
                serviceName: "indexnow";
                field: "indexnowSite";
                linkable: "indexnow_site_id";
                primaryKey: "id";
            };
        };
    };
};
export default _default;
