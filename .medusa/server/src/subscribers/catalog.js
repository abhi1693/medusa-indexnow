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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY2F0YWxvZy5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL3NyYy9zdWJzY3JpYmVycy9jYXRhbG9nLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7OztBQXlCQSxpQ0F5REM7QUFoRkQscURBTWtDO0FBQ2xDLG9DQUF5RDtBQUV6RCxNQUFNLGNBQWMsR0FBYTtJQUMvQixxQ0FBNkIsQ0FBQyxPQUFPO0lBQ3JDLHFDQUE2QixDQUFDLE9BQU87Q0FDdEMsQ0FBQTtBQUNELE1BQU0sZ0JBQWdCLEdBQWE7SUFDakMsdUNBQStCLENBQUMsT0FBTztJQUN2Qyx1Q0FBK0IsQ0FBQyxPQUFPO0NBQ3hDLENBQUE7QUFDRCxNQUFNLGFBQWEsR0FBYTtJQUM5QixvQ0FBNEIsQ0FBQyxPQUFPO0lBQ3BDLG9DQUE0QixDQUFDLE9BQU87SUFDcEMsb0NBQTRCLENBQUMsT0FBTztDQUNyQyxDQUFBO0FBRWMsS0FBSyxVQUFVLGNBQWMsQ0FBQyxFQUMzQyxLQUFLLEVBQ0wsU0FBUyxHQUNzQjtJQUMvQixNQUFNLEVBQUUsR0FBRyxLQUFLLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQTtJQUN4QixNQUFNLE9BQU8sR0FBRyxTQUFTLENBQUMsT0FBTyxDQUF3QixlQUFPLENBQUMsT0FBTyxDQUFDLENBQUE7SUFDekUsTUFBTSxPQUFPLEdBQUcsU0FBUyxDQUFDLE9BQU8sQ0FBa0IsZ0JBQVEsQ0FBQyxDQUFBO0lBQzVELE1BQU0sTUFBTSxHQUFHLE1BQU0sT0FBTyxDQUFDLG1CQUFtQixFQUFFLENBQUE7SUFDbEQsSUFBSSxDQUFDLE1BQU07UUFBRSxPQUFNO0lBQ25CLE1BQU0sTUFBTSxHQUFHLE1BQU0sQ0FBQyxNQUFNLENBQUE7SUFDNUIsSUFBSSxjQUFjLENBQUMsUUFBUSxDQUFDLEtBQUssQ0FBQyxJQUFJLENBQUMsRUFBRSxDQUFDO1FBQ3hDLE1BQU0sQ0FBQyxRQUFRLENBQUMsR0FBRyxNQUFNLE9BQU8sQ0FBQyxxQkFBcUIsQ0FDcEQsRUFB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