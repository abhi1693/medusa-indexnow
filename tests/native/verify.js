const assert = require("node:assert/strict")
const path = require("node:path")
const { getResolvedPlugins } = require("@medusajs/framework/utils")
exports.default = async ({ container }) => {
  const service = container.resolve("indexnow")
  const plugins = await getResolvedPlugins(
    process.cwd(),
    require("./medusa-config")
  )
  const plugin = plugins.find(
    (entry) => entry.name === "@abhi1693/medusa-indexnow"
  )
  assert.ok(plugin)
  const job = require(path.join(plugin.resolve, "jobs/notify-indexnow")).default
  const host = "https://shop.example"
  let paths = ["/products/old"]
  const batches = []
  let status = 200
  const nativeFetch = globalThis.fetch
  globalThis.fetch = async (url, init) => {
    if (url === host + "/sitemap.xml")
      return new Response(
        "<urlset>" +
          paths.map((p) => "<url><loc>" + host + p + "</loc></url>").join("") +
          "</urlset>"
      )
    if (url !== "https://api.indexnow.org/indexnow")
      throw Error("Unexpected transport: " + url)
    batches.push(JSON.parse(init.body).urlList.sort())
    return new Response(null, { status })
  }
  try {
    await job(container)
    assert.equal(batches.length, 0)
    await service.notify([
      "/products/private",
      "/products/old",
      "/products/old",
    ])
    paths = ["/products/new"]
    status = 429
    await assert.rejects(job(container), /HTTP 429/)
    await job(container)
    assert.equal(batches.length, 1)
    assert.deepEqual(batches[0], [
      host + "/products/new",
      host + "/products/old",
    ])
    assert.equal((await service.listIndexnowChanges({})).length, 1)
    await service.updateIndexnowSites({ id: host, retry_at: null })
    status = 202
    await job(container)
    assert.deepEqual(batches[1], batches[0])
    assert.equal((await service.listIndexnowChanges({})).length, 0)
    assert.deepEqual(
      JSON.parse((await service.listIndexnowSites({ id: host }))[0].pages),
      [[host + "/products/new", ""]]
    )
    await job(container)
    assert.equal(batches.length, 2)
    const product = await container.resolve("product").createProducts({
      title: "Fixture",
      handle: "new",
      status: "published",
    })
    const { updateProductsWorkflow } = require("@medusajs/medusa/core-flows")
    await updateProductsWorkflow(container).run({
      input: { products: [{ id: product.id, title: "Updated fixture" }] },
    })
    const deadline = Date.now() + 10000
    while (
      Date.now() < deadline &&
      !(await service.listIndexnowChanges({ url: host + "/products/new" }))
        .length
    ) {
      await new Promise((resolve) => setTimeout(resolve, 50))
    }
    await job(container)
    assert.deepEqual(batches[2], [host + "/products/new"])
    console.log(
      "Packed Medusa module, migrations, scheduled job and retry checkpoints passed"
    )
  } finally {
    globalThis.fetch = nativeFetch
  }
}
