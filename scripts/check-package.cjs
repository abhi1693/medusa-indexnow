const assert = require("node:assert/strict")
const { execFileSync } = require("node:child_process")
const { mkdtempSync, mkdirSync, rmSync, writeFileSync } = require("node:fs")
const { createRequire } = require("node:module")
const path = require("node:path")
const { getResolvedPlugins } = require("@medusajs/framework/utils")
const manifest = require("../package.json")
async function check() {
  const dir = mkdtempSync(path.join(process.cwd(), ".package-test-"))
  try {
    const [tar] = JSON.parse(
      execFileSync(
        "npm",
        ["pack", "--ignore-scripts", "--json", "--pack-destination", dir],
        { encoding: "utf8" }
      )
    )
    const dest = path.join(dir, "node_modules", manifest.name)
    mkdirSync(dest, { recursive: true })
    execFileSync("tar", [
      "-xzf",
      path.join(dir, tar.filename),
      "--strip-components=1",
      "-C",
      dest,
    ])
    const manifestPath = path.join(dir, "package.json")
    writeFileSync(manifestPath, '{"private":true}')
    const load = createRequire(manifestPath)
    assert.equal(tar.version, manifest.version)
    const files = new Set(tar.files.map((v) => v.path))
    for (const file of [
      manifest.main.slice(2),
      manifest.types.slice(2),
      ...manifest.config.release.requiredFiles,
    ])
      assert.ok(files.has(file), file)
    const { indexNowPlugins } = load(manifest.name)
    const plugins = indexNowPlugins({
      INDEXNOW_ENABLED: "true",
      INDEXNOW_STOREFRONT_URL: "https://fixture.example",
      INDEXNOW_KEY: "fixture-key",
    })
    const [plugin] = await getResolvedPlugins(dir, { plugins })
    assert.equal(plugin.modules.length, 1)
    assert.ok(load(plugin.modules[0].resolve).default)
    for (const file of ["subscribers/catalog", "jobs/notify-indexnow"])
      assert.equal(
        typeof load(path.join(plugin.resolve, file)).default,
        "function"
      )
    assert.equal(
      typeof load(path.join(plugin.resolve, "api/indexnow-key.txt/route")).GET,
      "function"
    )
    console.log(
      "Verified native Medusa discovery and packed files in " + tar.filename
    )
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}
check().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
