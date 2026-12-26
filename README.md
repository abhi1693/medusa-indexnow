# Medusa IndexNow

Submit public storefront URL changes to IndexNow from a Medusa v2 worker. The plugin reconciles the storefront's sitemap every five minutes. It records additions, renames and removals even when the underlying catalog record was deleted before the worker ran. Product, variant, category and collection events also flag changes on pages whose sitemap has no modification date.

## Configure a store

Install `@abhi1693/medusa-indexnow@0.1.0` in your Medusa backend and register it in `medusa-config.ts`. This version requires Medusa 2.25.4 or newer 2.x, UI 4.3.11 or newer 4.x and React 19.3.1 or newer 19.x. Earlier hosts should stay on 0.0.1.

```sh
npm install @abhi1693/medusa-indexnow@0.1.0
```

```ts
import { defineConfig } from "@medusajs/framework/utils"

export default defineConfig({
  plugins: ["@abhi1693/medusa-indexnow"],
})
```

Run `npx medusa db:migrate` and start the backend and worker. In **Settings → IndexNow → Configure connection**, enter your public HTTPS storefront origin and paste an IndexNow ownership key or select **Generate key**. Enable notifications and save. The Submissions card has its own Edit action for the sitemap path, catalog route prefixes and whether to submit existing URLs on the first scan. Both cards use summary rows and drawer editors with discard and stale-edit recovery. PostgreSQL stores the settings. Saving or rotating the key takes effect without restarting processes.

For local development, set the plugin option `developmentHttpOrigins` to the exact HTTP storefront origins, including ports (for example, `["http://localhost:3000"]`). The API and worker honor these origins only when `NODE_ENV=development`. If an origin is removed, Admin can still read and replace it.

Serve the URL displayed in **Published key location** on the storefront. For example, the key `example-key` belongs at `https://shop.example.com/example-key.txt`. Proxy matching root key files to Medusa's public `GET /indexnow/verification/{key}?origin={storefrontOrigin}`, with the configured public origin supplied by the storefront. Return its UTF-8 plain-text body and status with caching disabled. A disabled integration, different origin or old key returns 404. Use **Verify hosted key** on the Connection card to test the actual storefront response. The card records the verification time for the current settings. Each IndexNow POST includes the matching storefront URL as `keyLocation`. [IndexNow protocol](https://www.indexnow.org/documentation)

The settings endpoints under `/admin/indexnow/settings` require an authenticated staff user. Uniek maps reads to `settings.view` and writes to both `settings.view` and `settings.manage`, as it does for Shiprocket. Other stores can supply the optional `canManage(request)` permission callback and apply their own read policy. Configure a shared Medusa lock provider for multi-worker installations. The optional plugin option `lockProvider` selects an installed infrastructure provider.

## What gets submitted

- On the first successful scan, the worker records the existing URLs. Enable **Submit existing URLs** before the first scan if the existing pages should also be submitted. Later scans compare URLs and their real `lastmod` values. The reader supports standard sitemap indexes and URL sets, including namespaced image extensions. A failed child sitemap or malformed document aborts the scan before any removal is submitted.
- Native product and variant changes flag the product, product directory and current public category and collection paths. A product outside the public sitemap cannot cause its listing paths to be submitted unless it was previously public. Category and collection events flag their current pages. Renames submit both the previously recorded URL and the new one. A deleted or unpublished URL is detected when it leaves the sitemap.
- For CMS, custom pricing workflows or other changes without a sitemap date, record the affected public paths at the point where the change commits. This is a server-side API on the module:

  ```ts
  import { INDEXNOW, type IndexNowService } from "@abhi1693/medusa-indexnow"
  await container.resolve<IndexNowService>(INDEXNOW).notify(["/guides/wifi"])
  ```

- PostgreSQL stores the last acknowledged pages and pending changes. The job acquires Medusa's lock for the storefront origin. Use a shared locking provider when running multiple workers. Each IndexNow POST carries up to 10,000 unique URLs. HTTP 200 and 202 acknowledge receipt. Other responses preserve pending work. Throttling honors `Retry-After`, and permanent configuration errors back off for an hour. A network failure or interrupted transaction can repeat a submission on retry. Receipt does not guarantee indexing.
- Use one configuration per public storefront origin. The plugin submits only URLs present in a complete sitemap or previously recorded there. Keep private pages and query variants out of that sitemap. A deliberate empty URL set withdraws previously recorded URLs.

## Development and release

This repository targets Medusa 2.25.5. From the repository root:

```sh
docker compose run --rm tools npm ci
docker compose run --rm tools sh -ec 'npm run format:check && npm run typecheck && npm run build && npm run check:package'
docker compose -f compose.yaml -f compose.ci.yaml --profile ci run --rm test
docker compose -f compose.yaml -f compose.ci.yaml --profile ci run --rm native
docker compose -f compose.yaml -f compose.ci.yaml --profile ci down
```

The native fixture installs the packed artifact, builds a Medusa consumer, migrates an isolated PostgreSQL database, runs a native catalog update, exercises the job against a simulated IndexNow service and reads the ownership key over HTTP. The package ships Medusa's compiled runtime and TypeScript declarations. The release and publish workflows use the shared `abhi1693/actions` npm workflows. Configure npm trusted publishing for this repository and its publish workflow before the first release.

[Medusa plugin publishing guide](https://docs.medusajs.com/learn/fundamentals/plugins/create#5-publish-plugin-to-npm) · [IndexNow protocol](https://www.indexnow.org/documentation)
