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
    const routes = service.config.routes;
    if (categoryEvents.includes(event.name)) {
        const [category] = await catalog.listProductCategories({ id, is_active: true, is_internal: false }, { select: ["handle"] });
        if (category)
            await service.notify([
                routes.product_category + encodeURIComponent(category.handle),
            ]);
        return;
    }
    if (collectionEvents.includes(event.name)) {
        const [collection] = await catalog.listProductCollections({ id }, { select: ["handle"] });
        if (collection)
            await service.notify([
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
    await service.notify(paths, productPath);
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
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiY2F0YWxvZy5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL3NyYy9zdWJzY3JpYmVycy9jYXRhbG9nLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7OztBQXlCQSxpQ0F1REM7QUE5RUQscURBTWtDO0FBQ2xDLG9DQUF5RDtBQUV6RCxNQUFNLGNBQWMsR0FBYTtJQUMvQixxQ0FBNkIsQ0FBQyxPQUFPO0lBQ3JDLHFDQUE2QixDQUFDLE9BQU87Q0FDdEMsQ0FBQTtBQUNELE1BQU0sZ0JBQWdCLEdBQWE7SUFDakMsdUNBQStCLENBQUMsT0FBTztJQUN2Qyx1Q0FBK0IsQ0FBQyxPQUFPO0NBQ3hDLENBQUE7QUFDRCxNQUFNLGFBQWEsR0FBYTtJQUM5QixvQ0FBNEIsQ0FBQyxPQUFPO0lBQ3BDLG9DQUE0QixDQUFDLE9BQU87SUFDcEMsb0NBQTRCLENBQUMsT0FBTztDQUNyQyxDQUFBO0FBRWMsS0FBSyxVQUFVLGNBQWMsQ0FBQyxFQUMzQyxLQUFLLEVBQ0wsU0FBUyxHQUNzQjtJQUMvQixNQUFNLEVBQUUsR0FBRyxLQUFLLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQTtJQUN4QixNQUFNLE9BQU8sR0FBRyxTQUFTLENBQUMsT0FBTyxDQUF3QixlQUFPLENBQUMsT0FBTyxDQUFDLENBQUE7SUFDekUsTUFBTSxPQUFPLEdBQUcsU0FBUyxDQUFDLE9BQU8sQ0FBa0IsZ0JBQVEsQ0FBQyxDQUFBO0lBQzVELE1BQU0sTUFBTSxHQUFHLE9BQU8sQ0FBQyxNQUFNLENBQUMsTUFBTSxDQUFBO0lBQ3BDLElBQUksY0FBYyxDQUFDLFFBQVEsQ0FBQyxLQUFLLENBQUMsSUFBSSxDQUFDLEVBQUUsQ0FBQztRQUN4QyxNQUFNLENBQUMsUUFBUSxDQUFDLEdBQUcsTUFBTSxPQUFPLENBQUMscUJBQXFCLENBQ3BELEVBQUUsRUFBRSxFQUFFLFNBQVMsRUFBRSxJQUFJLEVBQUUsV0FBVyxFQUFFLEtBQUssRUFBRSxFQUMzQyxFQUFFLE1BQU0sRUFBRSxDQUFDLFFBQVEsQ0FBQyxFQUFFLENBQ3ZCLENBQUE7UUFDRCxJQUFJLFFBQVE7WUFDVixNQUFNLE9BQU8sQ0FBQyxNQUFNLENBQUM7Z0JBQ25CLE1BQU0sQ0FBQyxnQkFBZ0IsR0FBRyxrQkFBa0IsQ0FBQyxRQUFRLENBQUMsTUFBTSxDQUFDO2FBQzlELENBQUMsQ0FBQTtRQUNKLE9BQU07SUFDUixDQUFDO0lBQ0QsSUFBSSxnQkFBZ0IsQ0FBQyxRQUFRLENBQUMsS0FBSyxDQUFDLElBQUksQ0FBQyxFQUFFLENBQUM7UUFDMUMsTUFBTSxDQUFDLFVBQVUsQ0FBQyxHQUFHLE1BQU0sT0FBTyxDQUFDLHNCQUFzQixDQUN2RCxFQUFFLEVBQUUsRUFBRSxFQUNOLEVBQUUsTUFBTSxFQUFFLENBQUMsUUFBUSxDQUFDLEVBQUUsQ0FDdkIsQ0FBQTtRQUNELElBQUksVUFBVTtZQUNaLE1BQU0sT0FBTyxDQUFDLE1BQU0sQ0FBQztnQkFDbkIsTUFBTSxDQUFDLGtCQUFrQixHQUFHLGtCQUFrQixDQUFDLFVBQVUsQ0FBQyxNQUFNLENBQUM7YUFDbEUsQ0FBQyxDQUFBO1FBQ0osT0FBTTtJQUNSLENBQUM7SUFFRCxJQUFJLFNBQVMsR0FBRyxFQUFFLENBQUE7SUFDbEIsSUFBSSxhQUFhLENBQUMsUUFBUSxDQUFDLEtBQUssQ0FBQyxJQUFJLENBQUMsRUFBRSxDQUFDO1FBQ3ZDLE1BQU0sQ0FBQyxPQUFPLENBQUMsR0FBRyxNQUFNLE9BQU8sQ0FBQyxtQkFBbUIsQ0FDakQsRUFBRSxFQUFFLEVBQUUsRUFDTixFQUFFLFdBQVcsRUFBRSxJQUFJLEVBQUUsTUFBTSxFQUFFLENBQUMsWUFBWSxDQUFDLEVBQUUsQ0FDOUMsQ0FBQTtRQUNELElBQUksQ0FBQyxPQUFPLEVBQUUsVUFBVTtZQUFFLE9BQU07UUFDaEMsU0FBUyxHQUFHLE9BQU8sQ0FBQyxVQUFVLENBQUE7SUFDaEMsQ0FBQztJQUNELE1BQU0sQ0FBQyxPQUFPLENBQUMsR0FBRyxNQUFNLE9BQU8sQ0FBQyxZQUFZLENBQzFDLEVBQUUsRUFBRSxFQUFFLFNBQVMsRUFBRSxNQUFNLEVBQUUsV0FBVyxFQUFFLEVBQ3RDLEVBQUUsTUFBTSxFQUFFLENBQUMsSUFBSSxFQUFFLFFBQVEsQ0FBQyxFQUFFLFNBQVMsRUFBRSxDQUFDLFlBQVksRUFBRSxZQUFZLENBQUMsRUFBRSxDQUN0RSxDQUFBO0lBQ0QsSUFBSSxDQUFDLE9BQU87UUFBRSxPQUFNO0lBQ3BCLE1BQU0sV0FBVyxHQUFHLE1BQU0sQ0FBQyxPQUFPLEdBQUcsa0JBQWtCLENBQUMsT0FBTyxDQUFDLE1BQU0sQ0FBQyxDQUFBO0lBQ3ZFLE1BQU0sS0FBSyxHQUFHLENBQUMsV0FBVyxFQUFFLE1BQU0sQ0FBQyxPQUFPLENBQUMsS0FBSyxDQUFDLENBQUMsRUFBRSxDQUFDLENBQUMsQ0FBQyxJQUFJLEdBQUcsQ0FBQyxDQUFBO0lBQy9ELEtBQUssTUFBTSxRQUFRLElBQUksT0FBTyxDQUFDLFVBQVUsSUFBSSxFQUFFO1FBQzdDLElBQUksUUFBUSxDQUFDLFNBQVMsSUFBSSxDQUFDLFFBQVEsQ0FBQyxXQUFXO1lBQzdDLEtBQUssQ0FBQyxJQUFJLENBQUMsTUFBTSxDQUFDLGdCQUFnQixHQUFHLGtCQUFrQixDQUFDLFFBQVEsQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFBO0lBQzdFLElBQUksT0FBTyxDQUFDLFVBQVU7UUFDcEIsS0FBSyxDQUFDLElBQUksQ0FDUixNQUFNLENBQUMsa0JBQWtCLEdBQUcsa0JBQWtCLENBQUMsT0FBTyxDQUFDLFVBQVUsQ0FBQyxNQUFNLENBQUMsQ0FDMUUsQ0FBQTtJQUNILE1BQU0sT0FBTyxDQUFDLE1BQU0sQ0FBQyxLQUFLLEVBQUUsV0FBVyxDQUFDLENBQUE7QUFDMUMsQ0FBQztBQUVZLFFBQUEsTUFBTSxHQUFxQjtJQUN0QyxLQUFLLEVBQUU7UUFDTCw2QkFBcUIsQ0FBQyxPQUFPO1FBQzdCLDZCQUFxQixDQUFDLE9BQU87UUFDN0IsR0FBRyxjQUFjO1FBQ2pCLEdBQUcsZ0JBQWdCO1FBQ25CLEdBQUcsYUFBYTtLQUNqQjtJQUNELE9BQU8sRUFBRSxFQUFFLFlBQVksRUFBRSwwQkFBMEIsRUFBRTtDQUN0RCxDQUFBIn0=