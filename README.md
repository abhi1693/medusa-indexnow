# Medusa IndexNow

Submit public storefront URL changes to IndexNow from a Medusa v2 worker. The plugin reconciles the storefront's sitemap every five minutes. It records additions, renames and removals even when the underlying catalog record was deleted before the worker ran. Product, variant, category and collection events also flag changes on pages whose sitemap has no modification date.

## Configure a store

After the first npm release, install the package in your Medusa backend and register it in `medusa-config.ts`. For a pre-release review, install the Git repository at the exact commit under review. It contains the same compiled runtime.

```sh
npm install @abhi1693/medusa-indexnow
```

```ts
import { defineConfig } from "@medusajs/framework/utils"
import { indexNowPlugins } from "@abhi1693/medusa-indexnow"

export default defineConfig({
  plugins: [...indexNowPlugins(process.env)],
})
```

Set `INDEXNOW_ENABLED=true`, `INDEXNOW_STOREFRONT_URL=https://shop.example.com`, and `INDEXNOW_KEY` in the enabled backend and worker. Generate the ownership key once, for example with `openssl rand -hex 16`. The verification file is public by design. Run `npx medusa db:migrate` and start the worker. An omitted enable flag leaves the plugin unregistered.

The plugin serves the UTF-8 key at `/indexnow-key.txt` on Medusa. **IndexNow must be able to read that file on the public storefront host.** If the frontend is served separately, serve the same key at that path or proxy that exact path to the backend. Confirm that a public GET returns HTTP 200 and the key alone. The storefront also needs to serve a valid public sitemap. Its URLs, child sitemaps, verification file and configured origin must share the same HTTPS origin.

For custom routes, supply options directly instead of the environment helper.

```ts
{
  resolve: "@abhi1693/medusa-indexnow",
  options: {
    storefrontUrl: "https://shop.example.com",
    key: process.env.INDEXNOW_KEY,
    sitemapPath: "/sitemap.xml",
    routes: { product: "/products/", product_category: "/categories/", product_collection: "/collections/" },
    submitExisting: false,
  },
}
```

## What gets submitted

- On the first successful scan, the worker records the existing URLs. Set `submitExisting: true` before the first scan if the existing pages should also be submitted. Later scans compare URLs and their real `lastmod` values. The reader supports standard sitemap indexes and URL sets, including namespaced image extensions. A failed child sitemap or malformed document aborts the scan before any removal is submitted.
- Native product and variant changes flag the product, product directory and current public category and collection paths. A product outside the public sitemap cannot cause its listing paths to be submitted unless it was previously public. Category and collection events flag their current pages. Renames submit both the previously recorded URL and the new one. A deleted or unpublished URL is detected when it leaves the sitemap.
- For CMS, custom pricing workflows or other changes without a sitemap date, record the affected public paths at the point where the change commits. This is a server-side API on the module:

  ```ts
  import { INDEXNOW, type IndexNowService } from "@abhi1693/medusa-indexnow"
  await container.resolve<IndexNowService>(INDEXNOW).notify(["/guides/wifi"])
  ```

- PostgreSQL stores the last acknowledged pages and pending changes. The job acquires Medusa's lock for the storefront origin. Use a shared locking provider when running multiple workers. Each IndexNow POST carries up to 10,000 unique URLs. HTTP 200 and 202 acknowledge receipt. Other responses preserve pending work. Throttling honors `Retry-After`, and permanent configuration errors back off for an hour. A network failure or interrupted transaction can repeat a submission on retry. Receipt does not guarantee indexing.
- Use one configuration per public storefront origin. The plugin submits only URLs present in a complete sitemap or previously recorded there. Keep private pages and query variants out of that sitemap. A deliberate empty URL set withdraws previously recorded URLs.

## Development and release

This repository targets Medusa 2.22.4. From the repository root:

```sh
docker compose run --rm tools npm ci
docker compose run --rm tools sh -ec 'npm run format:check && npm run typecheck && npm run build && npm run check:package'
docker compose -f compose.yaml -f compose.ci.yaml --profile ci run --rm test
docker compose -f compose.yaml -f compose.ci.yaml --profile ci run --rm native
docker compose -f compose.yaml -f compose.ci.yaml --profile ci down
```

The native fixture installs the packed artifact, builds a Medusa consumer, migrates an isolated PostgreSQL database runs a native catalog update, exercises the job against a simulated IndexNow service and reads the ownership key over HTTP. The package ships Medusa's compiled runtime and TypeScript declarations. The release and publish workflows use the shared `abhi1693/actions` npm workflows. Configure npm trusted publishing for this repository and its publish workflow before the first release.

[Medusa plugin publishing guide](https://docs.medusajs.com/learn/fundamentals/plugins/create#5-publish-plugin-to-npm) · [IndexNow protocol](https://www.indexnow.org/documentation)
