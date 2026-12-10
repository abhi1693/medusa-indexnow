"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
const utils_1 = require("@medusajs/framework/utils");
const verify_1 = require("../../lib/verify");
const indexnow_site_1 = require("./models/indexnow-site");
const indexnow_change_1 = require("./models/indexnow-change");
const indexnow_settings_1 = require("./models/indexnow-settings");
const config_1 = require("../../lib/config");
class IndexnowService extends (0, utils_1.MedusaService)({
    IndexnowSite: indexnow_site_1.IndexnowSite,
    IndexnowChange: indexnow_change_1.IndexnowChange,
    IndexnowSettings: indexnow_settings_1.IndexnowSettings,
}) {
    manager;
    developmentHttpOrigins;
    canManage;
    lockProvider;
    constructor(container, options = {}) {
        super(container);
        this.manager = container.manager;
        this.developmentHttpOrigins = new Set(process.env.NODE_ENV === "development"
            ? options.developmentHttpOrigins?.map((origin) => origin.trim().replace(/\/$/, ""))
            : []);
        this.canManage = options.canManage;
        this.lockProvider = options.lockProvider;
    }
    allowsOrigin(origin) {
        return (!origin.startsWith("http:") || this.developmentHttpOrigins.has(origin));
    }
    requireAllowedOrigin(origin) {
        if (!this.allowsOrigin(origin))
            throw new config_1.SettingsError(this.developmentHttpOrigins.size
                ? "Use HTTPS or a configured development HTTP storefront origin."
                : "Use HTTPS for the storefront origin.");
    }
    async readSettings() {
        const [row] = await this.listIndexnowSettings({ id: "default" });
        if (!row)
            throw new Error("IndexNow settings are missing. Run database migrations.");
        return {
            revision: row.revision,
            verifiedAt: row.verified_at?.toISOString() ?? null,
            ...(0, config_1.settingsFrom)(row.data),
        };
    }
    async activeConfiguration() {
        const settings = await this.readSettings();
        return settings.enabled && this.allowsOrigin(settings.storefrontUrl)
            ? (0, config_1.configuration)(settings)
            : null;
    }
    // HTTP writers and reconciliation hold the same native locking-module lock.
    async saveSettings(input, actor) {
        const settings = (0, config_1.settingsFrom)(input);
        this.requireAllowedOrigin(settings.storefrontUrl);
        const revision = input.revision;
        if (typeof revision !== "number" ||
            !Number.isSafeInteger(revision) ||
            revision < 0)
            throw new config_1.SettingsError("Invalid settings revision.");
        const changed = await this.manager
            .getKnex()("indexnow_settings")
            .where({ id: "default", revision })
            .update({
            data: JSON.stringify(settings),
            revision: revision + 1,
            updated_by: actor,
            verified_at: null,
            updated_at: new Date(),
        });
        if (!changed)
            throw new config_1.SettingsError("Settings changed. Reload before saving.", 409);
        return { revision: revision + 1, verifiedAt: null, ...settings };
    }
    async verifySettings(revision) {
        const settings = await this.readSettings();
        if (!settings.enabled || settings.revision !== revision)
            throw new config_1.SettingsError("Save and enable the current connection before verifying.", 409);
        this.requireAllowedOrigin(settings.storefrontUrl);
        await (0, verify_1.verifyHostedKey)((0, config_1.configuration)(settings));
        const verifiedAt = new Date();
        const changed = await this.manager
            .getKnex()("indexnow_settings")
            .where({ id: "default", revision })
            .update({ verified_at: verifiedAt });
        if (!changed)
            throw new config_1.SettingsError("Settings changed. Reload before verifying.", 409);
        return { verifiedAt: verifiedAt.toISOString(), revision };
    }
    async acknowledge(id, pages, receipts, context = {}) {
        await this.updateIndexnowSites({ id, pages, retry_at: null }, context);
        if (receipts.length)
            await this.deleteIndexnowChanges(receipts, context);
    }
    async notify(paths, subject) {
        const config = await this.activeConfiguration();
        if (config)
            await this.queueChanges(config, paths, subject);
    }
    async queueChanges(config, paths, subject) {
        const urls = new Set(paths.map((path) => (0, config_1.siteUrl)(config.origin, path)));
        const required = subject ? (0, config_1.siteUrl)(config.origin, subject) : null;
        if (urls.size)
            await this.createIndexnowChanges(Array.from(urls, (url) => ({
                site_id: config.origin,
                url,
                subject: required,
            })));
    }
}
exports.default = IndexnowService;
__decorate([
    (0, utils_1.InjectTransactionManager)(),
    __param(3, (0, utils_1.MedusaContext)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Array, Object]),
    __metadata("design:returntype", Promise)
], IndexnowService.prototype, "acknowledge", null);
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2VydmljZS5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uL3NyYy9tb2R1bGVzL2luZGV4bm93L3NlcnZpY2UudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7QUFHQSxxREFJa0M7QUFDbEMsNkNBQWtEO0FBQ2xELDBEQUFxRDtBQUNyRCw4REFBeUQ7QUFDekQsa0VBQTZEO0FBQzdELDZDQU15QjtBQUV6QixNQUFxQixlQUFnQixTQUFRLElBQUEscUJBQWEsRUFBQztJQUN6RCxZQUFZLEVBQVosNEJBQVk7SUFDWixjQUFjLEVBQWQsZ0NBQWM7SUFDZCxnQkFBZ0IsRUFBaEIsb0NBQWdCO0NBQ2pCLENBQUM7SUFDaUIsT0FBTyxDQUFlO0lBQ3RCLHNCQUFzQixDQUFhO0lBQzNDLFNBQVMsQ0FBd0Q7SUFDakUsWUFBWSxDQUFTO0lBQzlCLFlBQ0UsU0FBK0QsRUFDL0QsVUFJSSxFQUFFO1FBRU4sS0FBSyxDQUFDLFNBQVMsQ0FBQyxDQUFBO1FBQ2hCLElBQUksQ0FBQyxPQUFPLEdBQUcsU0FBUyxDQUFDLE9BQU8sQ0FBQTtRQUNoQyxJQUFJLENBQUMsc0JBQXNCLEdBQUcsSUFBSSxHQUFHLENBQ25DLE9BQU8sQ0FBQyxHQUFHLENBQUMsUUFBUSxLQUFLLGFBQWE7WUFDcEMsQ0FBQyxDQUFDLE9BQU8sQ0FBQyxzQkFBc0IsRUFBRSxHQUFHLENBQUMsQ0FBQyxNQUFNLEVBQUUsRUFBRSxDQUM3QyxNQUFNLENBQUMsSUFBSSxFQUFFLENBQUMsT0FBTyxDQUFDLEtBQUssRUFBRSxFQUFFLENBQUMsQ0FDakM7WUFDSCxDQUFDLENBQUMsRUFBRSxDQUNQLENBQUE7UUFDRCxJQUFJLENBQUMsU0FBUyxHQUFHLE9BQU8sQ0FBQyxTQUFTLENBQUE7UUFDbEMsSUFBSSxDQUFDLFlBQVksR0FBRyxPQUFPLENBQUMsWUFBWSxDQUFBO0lBQzFDLENBQUM7SUFDTyxZQUFZLENBQUMsTUFBYztRQUNqQyxPQUFPLENBQ0ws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