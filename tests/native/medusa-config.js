const { defineConfig } = require("@medusajs/framework/utils")
const url = new URL(process.env.DATABASE_URL)
if (
  process.env.CI !== "true" ||
  url.hostname !== "db" ||
  !/^\/indexnow_test_[0-9a-f]+$/.test(url.pathname)
)
  throw Error("Disposable CI only")
module.exports = defineConfig({
  projectConfig: {
    databaseUrl: url.href,
    databaseDriverOptions: { connection: { ssl: false } },
    http: {
      storeCors: "",
      adminCors: "",
      authCors: "",
      jwtSecret: "isolated-indexnow-test",
      cookieSecret: "isolated-indexnow-test",
    },
  },
  admin: { disable: true },
  plugins: [
    {
      resolve: "@abhi1693/medusa-indexnow",
      options: { storefrontUrl: "https://shop.example", key: "isolated-key" },
    },
  ],
})
