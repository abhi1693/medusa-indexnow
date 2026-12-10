const { test } = require("node:test")
const assert = require("node:assert/strict")
const {
  configuration,
  defaultSettings,
  settingsFrom,
  siteUrl,
} = require("../.medusa/server/src/lib/config")
const { readSitemap } = require("../.medusa/server/src/lib/sitemap")
const { submit, SubmissionError } = require("../.medusa/server/src/lib/submit")
const { reconcile } = require("../.medusa/server/src/lib/reconcile")
const catalog = require("../.medusa/server/src/subscribers/catalog").default
const {
  GET,
} = require("../.medusa/server/src/api/indexnow/verification/[key]/route")
const origin = "https://shop.example"
const settings = {
  ...defaultSettings,
  enabled: true,
  storefrontUrl: origin,
  key: "test-key-123",
}
const config = configuration(settingsFrom(settings))
const ns = "http://www.sitemaps.org/schemas/sitemap/0.9"
const xml = (pages) =>
  '<urlset xmlns="' +
  ns +
  '">' +
  pages
    .map(
      ([p, m]) =>
        "<url><loc>" +
        origin +
        p +
        "</loc>" +
        (m ? "<lastmod>" + m + "</lastmod>" : "") +
        "</url>"
    )
    .join("") +
  "</urlset>"
function fixture(initial, journal = []) {
  const s = {
    config,
    activeConfiguration: async () => s.config,
    state: null,
    journal,
    batches: [],
    xml: xml(initial),
    status: 200,
    async listIndexnowSites() {
      return s.state ? [s.state] : []
    },
    async createIndexnowSites(row) {
      s.state = row
    },
    async updateIndexnowSites(patch) {
      Object.assign(s.state, patch)
    },
    async listIndexnowChanges() {
      return [...s.journal]
    },
    async deleteIndexnowChanges(ids) {
      s.journal = s.journal.filter((v) => !ids.includes(v.id))
    },
    async acknowledge(id, pages, ids) {
      s.state = { id, pages, retry_at: null }
      await s.deleteIndexnowChanges(ids)
    },
    async request(url, options) {
      if (url === config.sitemap) return new Response(s.xml)
      assert.equal(url, "https://api.indexnow.org/indexnow")
      const body = JSON.parse(options.body)
      assert.equal(body.keyLocation, origin + "/" + config.key + ".txt")
      s.batches.push(body.urlList)
      return new Response(null, { status: s.status })
    },
  }
  return s
}

test("configuration opts in explicitly and constrains ownership, routes and transport", async () => {
  assert.equal(defaultSettings.enabled, false)
  for (const input of [
    { key: "tiny" },
    { storefrontUrl: "ftp://example.org" },
    { storefrontUrl: origin + "/a/.." },
    { storefrontUrl: "http://staff@localhost:3000" },
    { storefrontUrl: "http://localhost:3000?preview" },
    { storefrontUrl: "http://localhost:3000/#preview" },
    { storefrontUrl: origin + "/shop" },
    { sitemapPath: "https://other.example/sitemap.xml" },
    { routes: { product: "//other.example/" } },
  ])
    assert.throws(() => settingsFrom({ ...settings, ...input }))
  for (const url of [
    "https://other.example/",
    "//other.example/x",
    "https://user@shop.example/",
    "/p#fragment",
  ])
    assert.throws(() => siteUrl(origin, url))
  const response = {
    setHeader() {},
    type: () => ({ send: (v) => v }),
    sendStatus: (s) => s,
  }
  const get = (key, host, active) =>
    GET(
      {
        params: { key },
        query: { origin: host },
        scope: { resolve: () => ({ activeConfiguration: async () => active }) },
      },
      response
    )
  assert.equal(await get(config.key, origin, config), config.key)
  assert.equal(await get("wrong-key", origin, config), 404)
  assert.equal(await get(config.key, "https://other.example", config), 404)
  assert.equal(await get(config.key, origin, null), 404)
})
test("reads namespaced sitemaps and ignores image extensions, decodes XML and follows same-site indexes", async () => {
  const index =
    '<s:sitemapindex xmlns:s="' +
    ns +
    '"><s:sitemap><s:loc>' +
    origin +
    "/p.xml</s:loc></s:sitemap></s:sitemapindex>"
  const page =
    '<urlset xmlns="' +
    ns +
    '" xmlns:i="http://www.google.com/schemas/sitemap-image/1.1"><url><loc>' +
    origin +
    "/a?b=1&amp;c=2</loc><i:image><i:loc>https://elsewhere.com/photo</i:loc></i:image><lastmod>2026-12-06</lastmod></url></urlset>"
  const result = await readSitemap(config, async (url, opts) => {
    assert.equal(opts.redirect, "error")
    return new Response(url === config.sitemap ? index : page)
  })
  assert.deepEqual([...result], [[origin + "/a?b=1&c=2", "2026-12-06"]])
})
test("a failed, malformed or cross-origin sitemap cannot announce removals", async () => {
  const s = fixture([["/old", ""]])
  await reconcile(s, s.request)
  for (const value of [
    "<html/>",
    "<urlset>",
    "<!DOCTYPE urlset><urlset/>",
    "<urlset><url/></urlset>",
    xml([["/a", ""]]).replace(origin, "https://outside.org"),
    "<sitemapindex><sitemap><loc>" +
      origin +
      "/again.xml</loc></sitemap></sitemapindex>",
  ]) {
    s.xml = value
    await assert.rejects(reconcile(s, s.request))
    assert.deepEqual(JSON.parse(s.state.pages), [[origin + "/old", ""]])
  }
  assert.equal(s.batches.length, 0)
})
test("public additions, lastmod changes, deleted URLs and event IDs advance only on acceptance", async () => {
  const s = fixture([
    ["/old", ""],
    ["/keep", "yesterday"],
  ])
  assert.equal(await reconcile(s, s.request), 0)
  s.xml = xml([
    ["/new", ""],
    ["/keep", "today"],
  ])
  s.journal = [
    { id: "a", url: origin + "/keep" },
    { id: "b", url: origin + "/private" },
    { id: "c", url: origin + "/new", subject: origin + "/draft" },
  ]
  s.status = 403
  await assert.rejects(reconcile(s, s.request), SubmissionError)
  assert.deepEqual(
    s.journal.map((v) => v.id),
    ["a"]
  )
  assert.equal(await reconcile(s, s.request), 0)
  s.state.retry_at = null
  s.status = 202
  const ack = s.acknowledge
  s.acknowledge = async (...args) => {
    s.journal.push({ id: "late", url: origin + "/keep" })
    return ack(...args)
  }
  assert.equal(await reconcile(s, s.request), 3)
  assert.deepEqual(
    s.batches[1].sort(),
    ["/keep", "/new", "/old"].map((p) => origin + p)
  )
  assert.deepEqual(
    s.journal.map((v) => v.id),
    ["late"]
  )
  s.acknowledge = ack
  assert.equal(await reconcile(s, s.request), 1)
  assert.equal(await reconcile(s, s.request), 0)
})
test("batches never exceed 10,000 and a partial failure resumes from the successful batch", async () => {
  const s = fixture(Array.from({ length: 10001 }, (_, i) => ["/p" + i, ""]))
  s.config = { ...config, submitExisting: true }
  const request = async (url, options) => {
    if (url !== config.sitemap && s.batches.length === 1) s.status = 503
    return s.request(url, options)
  }
  await assert.rejects(reconcile(s, request), /HTTP 503/)
  assert.equal(s.batches[0].length, 10000)
  assert.equal(JSON.parse(s.state.pages).length, 10000)
  s.status = 200
  s.state.retry_at = null
  assert.equal(await reconcile(s, s.request), 1)
  assert.deepEqual(s.batches[2], s.batches[1])
})
test("receipts, throttling and transport failures follow the IndexNow protocol", async () => {
  const url = origin + "/p"
  for (const status of [200, 202])
    await submit(config, [url, url], async (endpoint, init) => {
      assert.equal(endpoint, "https://api.indexnow.org/indexnow")
      assert.equal(init.method, "POST")
      assert.equal(init.redirect, "error")
      assert.deepEqual(JSON.parse(init.body), {
        host: "shop.example",
        key: config.key,
        keyLocation: config.keyLocation,
        urlList: [url],
      })
      return new Response(null, { status })
    })
  for (const retry of ["7200", new Date(Date.now() + 7200000).toUTCString()])
    await assert.rejects(
      submit(
        config,
        [url],
        async () =>
          new Response(null, { status: 429, headers: { "Retry-After": retry } })
      ),
      (e) => e.retryAt.getTime() > Date.now() + 7100000
    )
  await assert.rejects(
    submit(config, [url], async () => {
      throw Error("unavailable")
    }),
    /unavailable/
  )
  for (const urls of [
    [],
    ["https://other.example"],
    Array.from({ length: 10001 }, (_, i) => "/" + i),
  ])
    await assert.rejects(
      submit(config, urls, () => {
        throw Error("unexpected request")
      }),
      /Invalid|belong/
    )
})
test("catalog events resolve the current public product and its public listing paths", async () => {
  const sent = []
  const service = {
    activeConfiguration: async () => config,
    queueChanges: (c, ...a) => {
      assert.equal(c, config)
      sent.push(a)
    },
  }
  const product = {
    handle: "gw 1",
    categories: [
      { handle: "wifi", is_active: true, is_internal: false },
      { handle: "private", is_active: true, is_internal: true },
    ],
    collection: { handle: "gateways" },
  }
  const catalogModule = {
    listProducts: async (filter) => {
      assert.equal(filter.status, "published")
      return filter.id === "p" ? [product] : []
    },
    listProductVariants: async (f, options) => {
      assert.equal(options.withDeleted, true)
      return f.id === "v" ? [{ product_id: "p" }] : []
    },
    listProductCategories: async () => [{ handle: "wifi" }],
    listProductCollections: async () => [{ handle: "gateways" }],
  }
  const container = {
    resolve: (k) => (k === "indexnow" ? service : catalogModule),
  }
  for (const [name, id] of [
    ["product.updated", "p"],
    ["product-variant.deleted", "v"],
    ["product.updated", "draft"],
    ["product-variant.updated", "gone"],
    ["product-category.updated", "cat"],
    ["product-collection.updated", "col"],
  ])
    await catalog({ event: { name, data: { id } }, container })
  const productPaths = [
    [
      "/products/gw%201",
      "/products",
      "/categories/wifi",
      "/collections/gateways",
    ],
    "/products/gw%201",
  ]
  assert.deepEqual(sent, [
    productPaths,
    productPaths,
    [["/categories/wifi"]],
    [["/collections/gateways"]],
  ])
})

test("reads the exact bounded key file and treats expired or unreachable ownership as a failure", async () => {
  const { verifyHostedKey } = require("../.medusa/server/src/lib/verify")
  await verifyHostedKey(config, async (url, init) => {
    assert.equal(url, config.keyLocation)
    assert.equal(init.redirect, "error")
    return new Response(config.key)
  })
  for (const body of [
    config.key + "\n",
    config.key.slice(1),
    "",
    "x".repeat(8192),
  ])
    await assert.rejects(
      verifyHostedKey(config, async () => new Response(body)),
      (e) => e.status === 422
    )
  await assert.rejects(
    verifyHostedKey(config, async () => new Response(null, { status: 404 })),
    (e) => e.status === 422
  )
  await assert.rejects(
    verifyHostedKey(config, async () => {
      throw Error("offline")
    }),
    (e) => e.status === 502
  )
})
