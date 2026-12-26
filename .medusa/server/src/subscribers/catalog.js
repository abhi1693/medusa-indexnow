"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
exports.default = catalogChanged;
const utils_1 = require("@medusajs/framework/utils");
const index_1 = require("../index");
const categoryEvents = [
    utils_1.ProductCategoryWorkflowEvents.CREATED,
    utils_1.ProductCategoryWorkflowEvents.UPDATED,
];
const collectionEvents = [
    utils_1.ProductCollectionWorkflowEvents.CREATED,
    utils_1.ProductCollectionWorkflowEvents.UPDATED,
];
const variantEvents = [
    utils_1.ProductVariantWorkflowEvents.CREATED,
    utils_1.ProductVariantWorkflowEvents.UPDATED,
    utils_1.ProductVariantWorkflowEvents.DELETED,
];
async function catalogChanged({ event, container, }) {
    const id = event.data.id;
    const catalog = container.resolve(utils_1.Modules.PRODUCT);
    const service = container.resolve(index_1.INDEXNOW);
    const config = await service.activeConfiguration();
    if (!config)
        return;
    const routes = config.routes;
    if (categoryEvents.includes(event.name)) {
        const [category] = await catalog.listProductCategories({ id, is_active: true, is_internal: false }, { select: ["handle"] });
        if (category)
            await service.queueChanges(config, [
                routes.product_category + encodeURIComponent(category.handle),
            ]);
        return;
    }
    if (collectionEvents.includes(event.name)) {
        const [collection] = await catalog.listProductCollections({ id }, { select: ["handle"] });
        if (collection)
            await service.queueChanges(config, [
                routes.product_collection + encodeURIComponent(collection.handle),
            ]);
        return;
    }
    let productId = id;
    if (variantEvents.includes(event.name)) {
        const [variant] = await catalog.listProductVariants({ id }, { withDeleted: true, select: ["product_id"] });
        if (!variant?.product_id)
            return;
        productId = variant.product_id;
    }
    const [product] = await catalog.listProducts({ id: productId, status: "published" }, { select: ["id", "handle"], relations: ["categories", "collection"] });
    if (!product)
        return;
    const productPath = routes.product + encodeURIComponent(product.handle);
    const paths = [productPath, routes.product.slice(0, -1) || "/"];
    for (const category of product.categories ?? [])
        if (category.is_active && !category.is_internal)
            paths.push(routes.product_category + encodeURIComponent(category.handle));
    if (product.collection)
        paths.push(routes.product_collection + encodeURIComponent(product.collection.handle));
    await service.queueChanges(config, paths, productPath);
}
exports.config = {
    event: [
        utils_1.ProductWorkflowEvents.CREATED,
        utils_1.ProductWorkflowEvents.UPDATED,
        ...categoryEvents,
        ...collectionEvents,
        ...variantEvents,
    ],
    context: { subscriberId: "indexnow-catalog-changed" },
};
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY2F0YWxvZy5qcyIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vc3JjL3N1YnNjcmliZXJzL2NhdGFsb2cudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7OztBQUVBLHFEQU1rQztBQUNsQyxvQ0FBeUQ7QUFFekQsTUFBTSxjQUFjLEdBQWE7SUFDL0IscUNBQTZCLENBQUMsT0FBTztJQUNyQyxxQ0FBNkIsQ0FBQyxPQUFPO0NBQ3RDLENBQUE7QUFDRCxNQUFNLGdCQUFnQixHQUFhO0lBQ2pDLHVDQUErQixDQUFDLE9BQU87SUFDdkMsdUNBQStCLENBQUMsT0FBTztDQUN4QyxDQUFBO0FBQ0QsTUFBTSxhQUFhLEdBQWE7SUFDOUIsb0NBQTRCLENBQUMsT0FBTztJQUNwQyxvQ0FBNEIsQ0FBQyxPQUFPO0lBQ3BDLG9DQUE0QixDQUFDLE9BQU87Q0FDckMsQ0FBQTtBQUVjLEtBQUsseUJBQXlCLEVBQzNDLEtBQUssRUFDTCxTQUFTLEdBQ3NCO0lBQy9CLE1BQU0sRUFBRSxHQUFHLEtBQUssQ0FBQyxJQUFJLENBQUMsRUFBRSxDQUFBO0lBQ3hCLE1BQU0sT0FBTyxHQUFHLFNBQVMsQ0FBQyxPQUFPLENBQXdCLGVBQU8sQ0FBQyxPQUFPLENBQUMsQ0FBQTtJQUN6RSxNQUFNLE9BQU8sR0FBRyxTQUFTLENBQUMsT0FBTyxDQUFrQixnQkFBUSxDQUFDLENBQUE7SUFDNUQsTUFBTSxNQUFNLEdBQUcsTUFBTSxPQUFPLENBQUMsbUJBQW1CLEVBQUUsQ0FBQTtJQUNsRCxJQUFJLENBQUMsTUFBTTtRQUFFLE9BQU07SUFDbkIsTUFBTSxNQUFNLEdBQUcsTUFBTSxDQUFDLE1BQU0sQ0FBQTtJQUM1QixJQUFJLGNBQWMsQ0FBQyxRQUFRLENBQUMsS0FBSyxDQUFDLElBQUksQ0FBQyxFQUFFLENBQUM7UUFDeEMsTUFBTSxDQUFDLFFBQVEsQ0FBQyxHQUFHLE1BQU0sT0FBTyxDQUFDLHFCQUFxQixDQUNwRCxFQUFFLEVBQUUsRUFBRSxTQUFTLEVBQUUsSUFBSSxFQUFFLFdBQVcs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