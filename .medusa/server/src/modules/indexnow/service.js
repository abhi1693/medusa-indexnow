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
const indexnow_site_1 = require("./models/indexnow-site");
const indexnow_change_1 = require("./models/indexnow-change");
const config_1 = require("../../lib/config");
class IndexnowService extends (0, utils_1.MedusaService)({
    IndexnowSite: indexnow_site_1.IndexnowSite,
    IndexnowChange: indexnow_change_1.IndexnowChange,
}) {
    config;
    constructor(container, options) {
        super(container);
        this.config = (0, config_1.configuration)(options);
    }
    async acknowledge(id, pages, receipts, context = {}) {
        await this.updateIndexnowSites({ id, pages, retry_at: null }, context);
        if (receipts.length)
            await this.deleteIndexnowChanges(receipts, context);
    }
    async notify(paths, subject) {
        const urls = new Set(paths.map((path) => (0, config_1.siteUrl)(this.config.origin, path)));
        const required = subject ? (0, config_1.siteUrl)(this.config.origin, subject) : null;
        if (urls.size)
            await this.createIndexnowChanges(Array.from(urls, (url) => ({
                site_id: this.config.origin,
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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoic2VydmljZS5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uL3NyYy9tb2R1bGVzL2luZGV4bm93L3NlcnZpY2UudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7QUFDQSxxREFJa0M7QUFDbEMsMERBQXFEO0FBQ3JELDhEQUF5RDtBQUN6RCw2Q0FBdUU7QUFFdkUsTUFBcUIsZUFBZ0IsU0FBUSxJQUFBLHFCQUFhLEVBQUM7SUFDekQsWUFBWSxFQUFaLDRCQUFZO0lBQ1osY0FBYyxFQUFkLGdDQUFjO0NBQ2YsQ0FBQztJQUNTLE1BQU0sQ0FBQTtJQUNmLFlBQVksU0FBa0MsRUFBRSxPQUFnQjtRQUM5RCxLQUFLLENBQUMsU0FBUyxDQUFDLENBQUE7UUFDaEIsSUFBSSxDQUFDLE1BQU0sR0FBRyxJQUFBLHNCQUFhLEVBQUMsT0FBTyxDQUFDLENBQUE7SUFDdEMsQ0FBQztJQUVLLEFBQU4sS0FBSyxDQUFDLFdBQVcsQ0FDZixFQUFVLEVBQ1YsS0FBYSxFQUNiLFFBQWtCLEVBQ0QsVUFBbUIsRUFBRTtRQUV0QyxNQUFNLElBQUksQ0FBQyxtQkFBbUIsQ0FBQyxFQUFFLEVBQUUsRUFBRSxLQUFLLEVBQUUsUUFBUSxFQUFFLElBQUksRUFBRSxFQUFFLE9BQU8sQ0FBQyxDQUFBO1FBQ3RFLElBQUksUUFBUSxDQUFDLE1BQU07WUFBRSxNQUFNLElBQUksQ0FBQyxxQkFBcUIsQ0FBQyxRQUFRLEVBQUUsT0FBTyxDQUFDLENBQUE7SUFDMUUsQ0FBQztJQUVELEtBQUssQ0FBQyxNQUFNLENBQUMsS0FBZSxFQUFFLE9BQWdCO1FBQzVDLE1BQU0sSUFBSSxHQUFHLElBQUksR0FBRyxDQUFDLEtBQUssQ0FBQyxHQUFHLENBQUMsQ0FBQyxJQUFJLEVBQUUsRUFBRSxDQUFDLElBQUEsZ0JBQU8sRUFBQyxJQUFJLENBQUMsTUFBTSxDQUFDLE1BQU0sRUFBRSxJQUFJLENBQUMsQ0FBQyxDQUFDLENBQUE7UUFDNUUsTUFBTSxRQUFRLEdBQUcsT0FBTyxDQUFDLENBQUMsQ0FBQyxJQUFBLGdCQUFPLEVBQUMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxNQUFNLEVBQUUsT0FBTyxDQUFDLENBQUMsQ0FBQyxDQUFDLElBQUksQ0FBQTtRQUN0RSxJQUFJLElBQUksQ0FBQyxJQUFJO1lBQ1gsTUFBTSxJQUFJLENBQUMscUJBQXFCLENBQzlCLEtBQUssQ0FBQyxJQUFJLENBQUMsSUFBSSxFQUFFLENBQUMsR0FBRyxFQUFFLEVBQUUsQ0FBQyxDQUFDO2dCQUN6QixPQUFPLEVBQUUsSUFBSSxDQUFDLE1BQU0sQ0FBQyxNQUFNO2dCQUMzQixHQUFHO2dCQUNILE9BQU8sRUFBRSxRQUFRO2FBQ2xCLENBQUMsQ0FBQyxDQUNKLENBQUE7SUFDTCxDQUFDO0NBQ0Y7QUFoQ0Qsa0NBZ0NDO0FBdEJPO0lBREwsSUFBQSxnQ0FBd0IsR0FBRTtJQUt4QixXQUFBLElBQUEscUJBQWEsR0FBRSxDQUFBOzs7O2tEQUlqQiJ9