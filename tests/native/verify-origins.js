const assert = require("node:assert/strict")

exports.default = async ({ container }) => {
  const service = container.resolve("indexnow")
  const local = "http://localhost:3000"
  const lan = "http://192.168.1.101:3000"
  let settings = await service.readSettings()
  const save = (storefrontUrl) =>
    service.saveSettings({ ...settings, storefrontUrl }, "fixture-staff")

  if (process.env.NODE_ENV === "development") {
    await assert.rejects(
      save("http://localhost:3001"),
      /configured development/
    )
    await assert.rejects(save(lan + "/shop"), /without a path/)
    for (const origin of [local, lan]) {
      settings = await save(origin + "/")
      assert.equal((await service.readSettings()).storefrontUrl, origin)
      assert.equal((await service.activeConfiguration()).origin, origin)
    }
  } else {
    assert.equal(process.env.NODE_ENV, "production")
    assert.equal(settings.storefrontUrl, lan)
    assert.equal(await service.activeConfiguration(), null)
    await assert.rejects(service.verifySettings(settings.revision), /Use HTTPS/)
    await assert.rejects(save(local), /Use HTTPS/)
    await save("https://shop.example")
    assert.equal(
      (await service.activeConfiguration()).origin,
      "https://shop.example"
    )
  }
}
