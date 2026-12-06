import IndexnowService from "./service";
declare const _default: import("@medusajs/types").ModuleExports<typeof IndexnowService> & {
    linkable: {
        readonly indexnowSite: {
            id: {
                serviceName: "indexnow";
                field: "indexnowSite";
                linkable: "indexnow_site_id";
                primaryKey: "id";
            };
            toJSON: () => {
                serviceName: "indexnow";
                field: "indexnowSite";
                linkable: "indexnow_site_id";
                primaryKey: "id";
            };
        };
        readonly indexnowChange: {
            id: {
                serviceName: "indexnow";
                field: "indexnowChange";
                linkable: "indexnow_change_id";
                primaryKey: "id";
            };
            toJSON: () => {
                serviceName: "indexnow";
                field: "indexnowChange";
                linkable: "indexnow_change_id";
                primaryKey: "id";
            };
        };
        readonly indexnowSettings: {
            id: {
                serviceName: "indexnow";
                field: "indexnowSettings";
                linkable: "indexnow_settings_id";
                primaryKey: "id";
            };
            toJSON: () => {
                serviceName: "indexnow";
                field: "indexnowSettings";
                linkable: "indexnow_settings_id";
                primaryKey: "id";
            };
        };
    };
};
export default _default;
