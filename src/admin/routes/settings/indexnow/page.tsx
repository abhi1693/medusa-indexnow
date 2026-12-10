import { defineRouteConfig } from "@medusajs/admin-sdk"
import {
  Alert,
  Badge,
  Button,
  Drawer,
  Heading,
  Input,
  Label,
  Switch,
  Text,
  toast,
  usePrompt,
} from "@medusajs/ui"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { useRef, useState, type FormEvent } from "react"
import {
  SettingsActions,
  SettingsCard,
  SettingsLoading,
  SettingsRow,
} from "../../../components/settings-section"
import { sdk } from "../../../lib/client"
import type { Settings } from "../../../../lib/config"
type Saved = Settings & {
  revision: number
  canManage: boolean
  verifiedAt: string | null
}
type Section = "Connection" | "Submissions"
const endpoint = "/admin/indexnow/settings"
const queryKey = ["indexnow-settings"]

export default function IndexNowSettings() {
  const query = useQuery({
    queryKey,
    queryFn: () => sdk.client.fetch<Saved>(endpoint),
    retry: false,
  })
  const cache = useQueryClient()
  const prompt = usePrompt()
  const returnFocus = useRef<HTMLElement | null>(null)
  const [editor, setEditor] = useState<Section | null>(null)
  const [draft, setDraft] = useState<Saved | null>(null)
  const [initial, setInitial] = useState<Saved | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")
  const saved = query.data
  const dirty = JSON.stringify(draft) !== JSON.stringify(initial)
  function begin(section: Section, trigger: HTMLElement | null) {
    if (!saved?.canManage) return
    returnFocus.current = trigger
    setDraft(saved)
    setInitial(saved)
    setError("")
    setEditor(section)
  }
  async function discard(action: "Cancel" | "Reload") {
    if (busy) return
    if (
      dirty &&
      !(await prompt({
        title: "Discard changes?",
        description: "Your IndexNow changes have not been saved.",
        confirmText: "Discard",
        cancelText: "Keep editing",
      }))
    )
      return
    if (action === "Cancel") {
      setEditor(null)
      return
    }
    setBusy(true)
    try {
      const data = (await query.refetch({ throwOnError: true })).data!
      setInitial(data)
      setDraft(data)
      setError("")
    } catch {
      setError("Could not reload settings. Your draft is still available.")
    } finally {
      setBusy(false)
    }
  }
  function update(patch: Partial<Settings>) {
    setDraft((value) => value && { ...value, ...patch })
    setError("")
  }
  function generateKey() {
    update({
      key: Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) =>
        byte.toString(16).padStart(2, "0")
      ).join(""),
    })
  }
  async function save(event: FormEvent) {
    event.preventDefault()
    if (!draft || !saved?.canManage || busy) return
    setBusy(true)
    setError("")
    try {
      const result = await sdk.client.fetch<Settings & { revision: number }>(
        endpoint,
        { method: "POST", body: draft }
      )
      cache.setQueryData(queryKey, { ...result, canManage: true })
      setEditor(null)
      toast.success("IndexNow settings saved")
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Could not save settings. Reload and try again."
      )
    } finally {
      setBusy(false)
    }
  }
  async function verify() {
    if (!saved?.enabled || !saved.canManage || busy) return
    setBusy(true)
    try {
      await sdk.client.fetch(endpoint + "/verify", {
        method: "POST",
        body: { revision: saved.revision },
      })
      await query.refetch({ throwOnError: true })
      toast.success("Hosted key verified")
    } catch (e) {
      toast.error(
        e instanceof Error ? e.message : "Could not verify the hosted key."
      )
    } finally {
      setBusy(false)
    }
  }
  const actions = (section: Section) =>
    saved?.canManage && (
      <SettingsActions
        name={section}
        onEdit={(trigger) => begin(section, trigger)}
      />
    )
  const configured = Boolean(saved?.storefrontUrl && saved.key)
  const keyUrl = saved?.enabled
    ? saved.storefrontUrl + "/" + saved.key + ".txt"
    : null
  return (
    <div className="flex flex-col gap-y-6">
      <Heading level="h1">IndexNow</Heading>
      {query.isPending ? (
        <SettingsLoading title="Connection" />
      ) : query.isError || !saved ? (
        <SettingsCard title="Connection">
          <div className="px-6 py-4">
            <Alert variant="error">
              IndexNow settings could not be loaded.
            </Alert>
            <Button
              size="small"
              className="mt-3"
              variant="secondary"
              onClick={() => query.refetch()}
            >
              Retry
            </Button>
          </div>
        </SettingsCard>
      ) : (
        <>
          <SettingsCard
            title="Connection"
            action={configured && actions("Connection")}
          >
            {!configured ? (
              <div className="px-6 py-8">
                <Text size="small" className="text-ui-fg-subtle">
                  No storefront configured.
                </Text>
                {saved.canManage && (
                  <Button
                    size="small"
                    className="mt-3"
                    variant="secondary"
                    onClick={(e) => begin("Connection", e.currentTarget)}
                  >
                    Configure connection
                  </Button>
                )}
              </div>
            ) : (
              <>
                <SettingsRow label="Notifications">
                  <Badge color={saved.enabled ? "green" : "grey"}>
                    {saved.enabled ? "Enabled" : "Disabled"}
                  </Badge>
                </SettingsRow>
                <SettingsRow label="Public storefront URL">
                  {saved.storefrontUrl || "—"}
                </SettingsRow>
                <SettingsRow label="Published key location">
                  {keyUrl ? (
                    <a
                      href={keyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="break-all text-ui-fg-interactive"
                    >
                      {keyUrl}
                    </a>
                  ) : (
                    "—"
                  )}
                </SettingsRow>
                <SettingsRow label="Last verified">
                  <div className="flex flex-wrap items-center gap-2">
                    <Text size="small">
                      {saved.verifiedAt
                        ? new Date(saved.verifiedAt).toLocaleString()
                        : "—"}
                    </Text>
                    {keyUrl && saved.canManage && (
                      <Button
                        size="small"
                        variant="secondary"
                        type="button"
                        disabled={busy}
                        onClick={verify}
                      >
                        Verify hosted key
                      </Button>
                    )}
                  </div>
                </SettingsRow>
              </>
            )}
          </SettingsCard>
          <SettingsCard title="Submissions" action={actions("Submissions")}>
            <SettingsRow label="First scan">
              {saved.submitExisting
                ? "Submit existing URLs"
                : "Record existing URLs"}
            </SettingsRow>
            <SettingsRow label="Sitemap">{saved.sitemapPath}</SettingsRow>
            <SettingsRow label="Product URL prefix">
              {saved.routes.product}
            </SettingsRow>
            <SettingsRow label="Category URL prefix">
              {saved.routes.product_category}
            </SettingsRow>
            <SettingsRow label="Collection URL prefix">
              {saved.routes.product_collection}
            </SettingsRow>
          </SettingsCard>
        </>
      )}
      <Drawer
        open={Boolean(editor && saved?.canManage)}
        onOpenChange={(open) => {
          if (!open) void discard("Cancel")
        }}
      >
        <Drawer.Content
          onEscapeKeyDown={(event) => {
            event.preventDefault()
            event.stopImmediatePropagation()
            void discard("Cancel")
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            returnFocus.current?.focus()
          }}
        >
          <Drawer.Header>
            <Drawer.Title>
              {editor === "Connection"
                ? "Storefront connection"
                : "Submission settings"}
            </Drawer.Title>
            <Drawer.Description className="sr-only">
              Edit IndexNow settings.
            </Drawer.Description>
          </Drawer.Header>
          {draft && (
            <form onSubmit={save} className="flex min-h-0 flex-1 flex-col">
              <Drawer.Body className="overflow-y-auto">
                <fieldset disabled={busy} className="flex flex-col gap-y-6">
                  {editor === "Connection" ? (
                    <>
                      <div className="flex items-center justify-between gap-3">
                        <Label htmlFor="indexnow-enabled">
                          Enable IndexNow
                        </Label>
                        <Switch
                          id="indexnow-enabled"
                          checked={draft.enabled}
                          onCheckedChange={(enabled) => update({ enabled })}
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <Label htmlFor="indexnow-origin">
                          Public storefront URL
                        </Label>
                        <Input
                          id="indexnow-origin"
                          value={draft.storefrontUrl}
                          type="url"
                          required={draft.enabled}
                          placeholder="https://shop.example.com"
                          onChange={(e) =>
                            update({ storefrontUrl: e.target.value })
                          }
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <Label htmlFor="indexnow-key">Ownership key</Label>
                        <div className="flex flex-wrap gap-2">
                          <Input
                            className="min-w-0 flex-1"
                            id="indexnow-key"
                            value={draft.key}
                            autoComplete="off"
                            required={draft.enabled}
                            minLength={8}
                            maxLength={128}
                            pattern="[A-Za-z0-9\-]{8,128}"
                            onChange={(e) => update({ key: e.target.value })}
                          />
                          <Button
                            type="button"
                            variant="secondary"
                            onClick={generateKey}
                          >
                            Generate key
                          </Button>
                        </div>
                        <Text size="small" className="text-ui-fg-subtle">
                          Paste an existing key or generate one. Saving a
                          replacement changes the public verification file.
                        </Text>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center justify-between gap-3">
                        <Label htmlFor="indexnow-existing">
                          Submit existing URLs on the first scan of this
                          storefront
                        </Label>
                        <Switch
                          id="indexnow-existing"
                          checked={draft.submitExisting}
                          onCheckedChange={(submitExisting) =>
                            update({ submitExisting })
                          }
                        />
                      </div>
                      <div className="mt-3 flex flex-col gap-3">
                        <div>
                          <Label htmlFor="indexnow-sitemap">Sitemap path</Label>
                          <Input
                            id="indexnow-sitemap"
                            required
                            value={draft.sitemapPath}
                            onChange={(e) =>
                              update({ sitemapPath: e.target.value })
                            }
                          />
                        </div>
                        {(
                          [
                            ["product", "Product"],
                            ["product_category", "Category"],
                            ["product_collection", "Collection"],
                          ] as const
                        ).map(([key, label]) => (
                          <div key={key}>
                            <Label htmlFor={"indexnow-" + key}>
                              {label} URL prefix
                            </Label>
                            <Input
                              id={"indexnow-" + key}
                              required
                              value={draft.routes[key]}
                              onChange={(e) =>
                                update({
                                  routes: {
                                    ...draft.routes,
                                    [key]: e.target.value,
                                  },
                                })
                              }
                            />
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                  {error && (
                    <div>
                      <Alert variant="error" role="alert">
                        {error}
                      </Alert>
                      <Button
                        type="button"
                        size="small"
                        className="mt-3"
                        variant="secondary"
                        onClick={() => discard("Reload")}
                      >
                        Reload settings
                      </Button>
                    </div>
                  )}
                </fieldset>
              </Drawer.Body>
              <Drawer.Footer>
                <Button
                  type="button"
                  variant="secondary"
                  disabled={busy}
                  onClick={() => discard("Cancel")}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  isLoading={busy}
                  disabled={busy || !dirty}
                >
                  Save settings
                </Button>
              </Drawer.Footer>
            </form>
          )}
        </Drawer.Content>
      </Drawer>
    </div>
  )
}
export const config = defineRouteConfig({ label: "IndexNow" })
