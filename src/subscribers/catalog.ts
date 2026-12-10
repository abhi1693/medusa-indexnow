import type { SubscriberArgs, SubscriberConfig } from "@medusajs/framework"
import type { IProductModuleService } from "@medusajs/framework/types"
import {
  Modules,
  ProductWorkflowEvents,
  ProductCategoryWorkflowEvents,
  ProductCollectionWorkflowEvents,
  ProductVariantWorkflowEvents,
} from "@medusajs/framework/utils"
import { INDEXNOW, type IndexNowService } from "../index"

const categoryEvents: string[] = [
  ProductCategoryWorkflowEvents.CREATED,
  ProductCategoryWorkflowEvents.UPDATED,
]
const collectionEvents: string[] = [
  ProductCollectionWorkflowEvents.CREATED,
  ProductCollectionWorkflowEvents.UPDATED,
]
const variantEvents: string[] = [
  ProductVariantWorkflowEvents.CREATED,
  ProductVariantWorkflowEvents.UPDATED,
  ProductVariantWorkflowEvents.DELETED,
]

export default async function catalogChanged({
  event,
  container,
}: SubscriberArgs<{ id: string }>) {
  const id = event.data.id
  const catalog = container.resolve<IProductModuleService>(Modules.PRODUCT)
  const service = container.resolve<IndexNowService>(INDEXNOW)
  const config = await service.activeConfiguration()
  if (!config) return
  const routes = config.routes
  if (categoryEvents.includes(event.name)) {
    const [category] = await catalog.listProductCategories(
      { id, is_active: true, is_internal: false },
      { select: ["handle"] }
    )
    if (category)
      await service.queueChanges(config, [
        routes.product_category + encodeURIComponent(category.handle),
      ])
    return
  }
  if (collectionEvents.includes(event.name)) {
    const [collection] = await catalog.listProductCollections(
      { id },
      { select: ["handle"] }
    )
    if (collection)
      await service.queueChanges(config, [
        routes.product_collection + encodeURIComponent(collection.handle),
      ])
    return
  }

  let productId = id
  if (variantEvents.includes(event.name)) {
    const [variant] = await catalog.listProductVariants(
      { id },
      { withDeleted: true, select: ["product_id"] }
    )
    if (!variant?.product_id) return
    productId = variant.product_id
  }
  const [product] = await catalog.listProducts(
    { id: productId, status: "published" },
    { select: ["id", "handle"], relations: ["categories", "collection"] }
  )
  if (!product) return
  const productPath = routes.product + encodeURIComponent(product.handle)
  const paths = [productPath, routes.product.slice(0, -1) || "/"]
  for (const category of product.categories ?? [])
    if (category.is_active && !category.is_internal)
      paths.push(routes.product_category + encodeURIComponent(category.handle))
  if (product.collection)
    paths.push(
      routes.product_collection + encodeURIComponent(product.collection.handle)
    )
  await service.queueChanges(config, paths, productPath)
}

export const config: SubscriberConfig = {
  event: [
    ProductWorkflowEvents.CREATED,
    ProductWorkflowEvents.UPDATED,
    ...categoryEvents,
    ...collectionEvents,
    ...variantEvents,
  ],
  context: { subscriberId: "indexnow-catalog-changed" },
}
