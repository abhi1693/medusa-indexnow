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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2VydmljZS5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vc3JjL21vZHVsZXMvaW5kZXhub3cvc2VydmljZS50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7OztBQUdBLHFEQUlrQztBQUNsQyw2Q0FBa0Q7QUFDbEQsMERBQXFEO0FBQ3JELDhEQUF5RDtBQUN6RCxrRUFBNkQ7QUFDN0QsNkNBTXlCO0FBRXpCLHFCQUFxQyxTQUFRLElBQUEscUJBQWEsRUFBQztJQUN6RCxZQUFZLEVBQVosNEJBQVk7SUFDWixjQUFjLEVBQWQsZ0NBQWM7SUFDZCxnQkFBZ0IsRUFBaEIsb0NBQWdCO0NBQ2pCLENBQUM7SUFDaUIsT0FBTyxDQUFlO0lBQ3RCLHNCQUFzQixDQUFhO0lBQzNDLFNBQVMsQ0FBd0Q7SUFDakUsWUFBWSxDQUFTO0lBQzlCLFlBQ0UsU0FBK0QsRUFDL0QsT0FBTyxHQUlILEVBQUU7UUFFTixLQUFLLENBQUMsU0FBUyxDQUFDLENBQUE7UUFDaEIsSUFBSSxDQUFDLE9BQU8sR0FBRyxTQUFTLENBQUMsT0FBTyxDQUFBO1FBQ2hDLElBQUksQ0FBQyxzQkFBc0IsR0FBRyxJQUFJLEdBQUcsQ0FDbkMsT0FBTyxDQUFDLEdBQUcsQ0FBQyxRQUFRLEtBQUssYUFBYTtZQUNwQyxDQUFDLENBQUMsT0FBTyxDQUFDLHNCQUFzQixFQUFFLEdBQUcsQ0FBQyxDQUFDLE1BQU0sRUFBRSxFQUFFLENBQzdDLE1BQU0sQ0FBQyxJQUFJLEVBQUUsQ0FBQyxPQUFPLENBQUMsS0FBSyxFQUFFLEVBQUUsQ0FBQyxDQUNqQztZQUNILENBQUMsQ0FBQyxFQUFFLENBQ1AsQ0FBQTtRQUNELElBQUksQ0FBQyxTQUFTLEdBQUcsT0FBTyxDQUFDLFNBQVMsQ0FBQTtRQUNsQyxJQUFJLENBQUMsWUFBWSxHQUFHLE9BQU8sQ0FBQyxZQUFZLENBQUE7SUFDMUMsQ0FBQztJQUNPLFlBQVksQ0FBQyxNQUFjO1FBQ2pDLE9BQU8sQ0FDTCxDQUFDLE1BQU0sQ0FBQyxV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