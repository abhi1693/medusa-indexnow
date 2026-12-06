import { SettingsError, type Configuration } from "./config"

export async function verifyHostedKey(
  config: Configuration,
  request: typeof fetch = fetch
) {
  try {
    const result = await request(config.keyLocation, {
      method: "GET",
      redirect: "error",
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    })
    if (result.status !== 200 || !result.body) {
      await result.body?.cancel()
      throw new SettingsError(
        "The storefront did not serve the key file with HTTP 200.",
        422
      )
    }
    const reader = result.body.getReader()
    const expected = Buffer.from(config.key, "utf8")
    let offset = 0
    try {
      for (;;) {
        const { done, value } = await reader.read()
        if (done) break
        if (
          value.length > expected.length - offset ||
          !expected.subarray(offset, offset + value.length).equals(value)
        )
          throw new SettingsError(
            "The published file does not contain the saved ownership key.",
            422
          )
        offset += value.length
      }
      if (offset !== expected.length)
        throw new SettingsError(
          "The published ownership key is incomplete.",
          422
        )
    } finally {
      await reader.cancel()
    }
  } catch (error) {
    if (error instanceof SettingsError) throw error
    throw new SettingsError("Could not reach the storefront key file.", 502)
  }
}
