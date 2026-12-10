"use strict";
const jsxRuntime = require("react/jsx-runtime");
const adminSdk = require("@medusajs/admin-sdk");
const ui = require("@medusajs/ui");
const reactQuery = require("@tanstack/react-query");
const react = require("react");
const icons = require("@medusajs/icons");
const Medusa = require("@medusajs/js-sdk");
const _interopDefault = (e) => e && e.__esModule ? e : { default: e };
const Medusa__default = /* @__PURE__ */ _interopDefault(Medusa);
function SettingsActions({
  name,
  disabled,
  onEdit
}) {
  const trigger = react.useRef(null), editing = react.useRef(false);
  return /* @__PURE__ */ jsxRuntime.jsxs(ui.DropdownMenu, { children: [
    /* @__PURE__ */ jsxRuntime.jsx(ui.DropdownMenu.Trigger, { asChild: true, children: /* @__PURE__ */ jsxRuntime.jsx(
      ui.IconButton,
      {
        ref: trigger,
        size: "small",
        variant: "transparent",
        "aria-label": `Actions for ${name}`,
        disabled,
        children: /* @__PURE__ */ jsxRuntime.jsx(icons.EllipsisHorizontal, {})
      }
    ) }),
    /* @__PURE__ */ jsxRuntime.jsx(
      ui.DropdownMenu.Content,
      {
        onCloseAutoFocus: (event) => {
          if (editing.current) {
            event.preventDefault();
            editing.current = false;
          }
        },
        children: /* @__PURE__ */ jsxRuntime.jsxs(
          ui.DropdownMenu.Item,
          {
            className: "flex items-center gap-x-2",
            onSelect: () => {
              editing.current = true;
              onEdit(trigger.current);
            },
            children: [
              /* @__PURE__ */ jsxRuntime.jsx(icons.PencilSquare, {}),
              "Edit"
            ]
          }
        )
      }
    )
  ] });
}
function SettingsCard({
  title,
  description,
  action,
  children
}) {
  return /* @__PURE__ */ jsxRuntime.jsxs(ui.Container, { className: "divide-y p-0", children: [
    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-start justify-between gap-x-4 px-6 py-4", children: [
      /* @__PURE__ */ jsxRuntime.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntime.jsx(ui.Heading, { level: "h2", children: title }),
        description && /* @__PURE__ */ jsxRuntime.jsx(ui.Text, { size: "small", className: "text-ui-fg-subtle", children: description })
      ] }),
      action
    ] }),
    children
  ] });
}
function SettingsRow({
  label,
  children
}) {
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "grid grid-cols-2 gap-x-4 px-6 py-4", children: [
    /* @__PURE__ */ jsxRuntime.jsx(
      ui.Text,
      {
        size: "small",
        leading: "compact",
        weight: "plus",
        className: "text-ui-fg-subtle",
        children: label
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsx("div", { className: "min-w-0 break-words text-ui-fg-subtle", children: typeof children === "string" ? /* @__PURE__ */ jsxRuntime.jsx(ui.Text, { size: "small", leading: "compact", children }) : children })
  ] });
}
function SettingsLoading({ title }) {
  return /* @__PURE__ */ jsxRuntime.jsx(SettingsCard, { title, children: /* @__PURE__ */ jsxRuntime.jsxs(
    "div",
    {
      role: "status",
      "aria-label": `Loading ${title}`,
      className: "animate-pulse px-6 py-4",
      children: [
        /* @__PURE__ */ jsxRuntime.jsx("span", { className: "sr-only", children: "Loading…" }),
        [1, 2, 3].map((n) => /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex justify-between py-3", children: [
          /* @__PURE__ */ jsxRuntime.jsx(
            "div",
            {
              className: "bg-ui-bg-component rounded",
              style: { width: "30%", height: 16 }
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(
            "div",
            {
              className: "bg-ui-bg-component rounded",
              style: { width: "40%", height: 16 }
            }
          )
        ] }, n))
      ]
    }
  ) });
}
const sdk = new Medusa__default.default({
  baseUrl: typeof __BACKEND_URL__ === "string" ? __BACKEND_URL__ : "/",
  auth: {
    type: typeof __AUTH_TYPE__ === "string" ? __AUTH_TYPE__ : "session",
    jwtTokenStorageKey: typeof __JWT_TOKEN_STORAGE_KEY__ === "string" ? __JWT_TOKEN_STORAGE_KEY__ : void 0
  }
});
const endpoint = "/admin/indexnow/settings";
const queryKey = ["indexnow-settings"];
function IndexNowSettings() {
  const query = reactQuery.useQuery({
    queryKey,
    queryFn: () => sdk.client.fetch(endpoint),
    retry: false
  });
  const cache = reactQuery.useQueryClient();
  const prompt = ui.usePrompt();
  const returnFocus = react.useRef(null);
  const [editor, setEditor] = react.useState(null);
  const [draft, setDraft] = react.useState(null);
  const [initial, setInitial] = react.useState(null);
  const [busy, setBusy] = react.useState(false);
  const [error, setError] = react.useState("");
  const saved = query.data;
  const dirty = JSON.stringify(draft) !== JSON.stringify(initial);
  function begin(section, trigger) {
    if (!saved?.canManage) return;
    returnFocus.current = trigger;
    setDraft(saved);
    setInitial(saved);
    setError("");
    setEditor(section);
  }
  async function discard(action) {
    if (busy) return;
    if (dirty && !await prompt({
      title: "Discard changes?",
      description: "Your IndexNow changes have not been saved.",
      confirmText: "Discard",
      cancelText: "Keep editing"
    }))
      return;
    if (action === "Cancel") {
      setEditor(null);
      return;
    }
    setBusy(true);
    try {
      const data = (await query.refetch({ throwOnError: true })).data;
      setInitial(data);
      setDraft(data);
      setError("");
    } catch {
      setError("Could not reload settings. Your draft is still available.");
    } finally {
      setBusy(false);
    }
  }
  function update(patch) {
    setDraft((value) => value && { ...value, ...patch });
    setError("");
  }
  function generateKey() {
    update({
      key: Array.from(
        crypto.getRandomValues(new Uint8Array(16)),
        (byte) => byte.toString(16).padStart(2, "0")
      ).join("")
    });
  }
  async function save(event) {
    event.preventDefault();
    if (!draft || !saved?.canManage || busy) return;
    setBusy(true);
    setError("");
    try {
      const result = await sdk.client.fetch(
        endpoint,
        { method: "POST", body: draft }
      );
      cache.setQueryData(queryKey, { ...result, canManage: true });
      setEditor(null);
      ui.toast.success("IndexNow settings saved");
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Could not save settings. Reload and try again."
      );
    } finally {
      setBusy(false);
    }
  }
  async function verify() {
    if (!saved?.enabled || !saved.canManage || busy) return;
    setBusy(true);
    try {
      await sdk.client.fetch(endpoint + "/verify", {
        method: "POST",
        body: { revision: saved.revision }
      });
      await query.refetch({ throwOnError: true });
      ui.toast.success("Hosted key verified");
    } catch (e) {
      ui.toast.error(
        e instanceof Error ? e.message : "Could not verify the hosted key."
      );
    } finally {
      setBusy(false);
    }
  }
  const actions = (section) => saved?.canManage && /* @__PURE__ */ jsxRuntime.jsx(
    SettingsActions,
    {
      name: section,
      onEdit: (trigger) => begin(section, trigger)
    }
  );
  const configured = Boolean(saved?.storefrontUrl && saved.key);
  const keyUrl = saved?.enabled ? saved.storefrontUrl + "/" + saved.key + ".txt" : null;
  return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col gap-y-6", children: [
    /* @__PURE__ */ jsxRuntime.jsx(ui.Heading, { level: "h1", children: "IndexNow" }),
    query.isPending ? /* @__PURE__ */ jsxRuntime.jsx(SettingsLoading, { title: "Connection" }) : query.isError || !saved ? /* @__PURE__ */ jsxRuntime.jsx(SettingsCard, { title: "Connection", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "px-6 py-4", children: [
      /* @__PURE__ */ jsxRuntime.jsx(ui.Alert, { variant: "error", children: "IndexNow settings could not be loaded." }),
      /* @__PURE__ */ jsxRuntime.jsx(
        ui.Button,
        {
          size: "small",
          className: "mt-3",
          variant: "secondary",
          onClick: () => query.refetch(),
          children: "Retry"
        }
      )
    ] }) }) : /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
      /* @__PURE__ */ jsxRuntime.jsx(
        SettingsCard,
        {
          title: "Connection",
          action: configured && actions("Connection"),
          children: !configured ? /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "px-6 py-8", children: [
            /* @__PURE__ */ jsxRuntime.jsx(ui.Text, { size: "small", className: "text-ui-fg-subtle", children: "No storefront configured." }),
            saved.canManage && /* @__PURE__ */ jsxRuntime.jsx(
              ui.Button,
              {
                size: "small",
                className: "mt-3",
                variant: "secondary",
                onClick: (e) => begin("Connection", e.currentTarget),
                children: "Configure connection"
              }
            )
          ] }) : /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
            /* @__PURE__ */ jsxRuntime.jsx(SettingsRow, { label: "Notifications", children: /* @__PURE__ */ jsxRuntime.jsx(ui.Badge, { color: saved.enabled ? "green" : "grey", children: saved.enabled ? "Enabled" : "Disabled" }) }),
            /* @__PURE__ */ jsxRuntime.jsx(SettingsRow, { label: "Public storefront URL", children: saved.storefrontUrl || "—" }),
            /* @__PURE__ */ jsxRuntime.jsx(SettingsRow, { label: "Published key location", children: keyUrl ? /* @__PURE__ */ jsxRuntime.jsx(
              "a",
              {
                href: keyUrl,
                target: "_blank",
                rel: "noreferrer",
                className: "break-all text-ui-fg-interactive",
                children: keyUrl
              }
            ) : "—" }),
            /* @__PURE__ */ jsxRuntime.jsx(SettingsRow, { label: "Last verified", children: /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntime.jsx(ui.Text, { size: "small", children: saved.verifiedAt ? new Date(saved.verifiedAt).toLocaleString() : "—" }),
              keyUrl && saved.canManage && /* @__PURE__ */ jsxRuntime.jsx(
                ui.Button,
                {
                  size: "small",
                  variant: "secondary",
                  type: "button",
                  disabled: busy,
                  onClick: verify,
                  children: "Verify hosted key"
                }
              )
            ] }) })
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsxs(SettingsCard, { title: "Submissions", action: actions("Submissions"), children: [
        /* @__PURE__ */ jsxRuntime.jsx(SettingsRow, { label: "First scan", children: saved.submitExisting ? "Submit existing URLs" : "Record existing URLs" }),
        /* @__PURE__ */ jsxRuntime.jsx(SettingsRow, { label: "Sitemap", children: saved.sitemapPath }),
        /* @__PURE__ */ jsxRuntime.jsx(SettingsRow, { label: "Product URL prefix", children: saved.routes.product }),
        /* @__PURE__ */ jsxRuntime.jsx(SettingsRow, { label: "Category URL prefix", children: saved.routes.product_category }),
        /* @__PURE__ */ jsxRuntime.jsx(SettingsRow, { label: "Collection URL prefix", children: saved.routes.product_collection })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntime.jsx(
      ui.Drawer,
      {
        open: Boolean(editor && saved?.canManage),
        onOpenChange: (open) => {
          if (!open) void discard("Cancel");
        },
        children: /* @__PURE__ */ jsxRuntime.jsxs(
          ui.Drawer.Content,
          {
            onEscapeKeyDown: (event) => {
              event.preventDefault();
              event.stopImmediatePropagation();
              void discard("Cancel");
            },
            onCloseAutoFocus: (event) => {
              event.preventDefault();
              returnFocus.current?.focus();
            },
            children: [
              /* @__PURE__ */ jsxRuntime.jsxs(ui.Drawer.Header, { children: [
                /* @__PURE__ */ jsxRuntime.jsx(ui.Drawer.Title, { children: editor === "Connection" ? "Storefront connection" : "Submission settings" }),
                /* @__PURE__ */ jsxRuntime.jsx(ui.Drawer.Description, { className: "sr-only", children: "Edit IndexNow settings." })
              ] }),
              draft && /* @__PURE__ */ jsxRuntime.jsxs("form", { onSubmit: save, className: "flex min-h-0 flex-1 flex-col", children: [
                /* @__PURE__ */ jsxRuntime.jsx(ui.Drawer.Body, { className: "overflow-y-auto", children: /* @__PURE__ */ jsxRuntime.jsxs("fieldset", { disabled: busy, className: "flex flex-col gap-y-6", children: [
                  editor === "Connection" ? /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
                      /* @__PURE__ */ jsxRuntime.jsx(ui.Label, { htmlFor: "indexnow-enabled", children: "Enable IndexNow" }),
                      /* @__PURE__ */ jsxRuntime.jsx(
                        ui.Switch,
                        {
                          id: "indexnow-enabled",
                          checked: draft.enabled,
                          onCheckedChange: (enabled) => update({ enabled })
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col gap-1", children: [
                      /* @__PURE__ */ jsxRuntime.jsx(ui.Label, { htmlFor: "indexnow-origin", children: "Public storefront URL" }),
                      /* @__PURE__ */ jsxRuntime.jsx(
                        ui.Input,
                        {
                          id: "indexnow-origin",
                          value: draft.storefrontUrl,
                          type: "url",
                          required: draft.enabled,
                          placeholder: "https://shop.example.com",
                          onChange: (e) => update({ storefrontUrl: e.target.value })
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col gap-1", children: [
                      /* @__PURE__ */ jsxRuntime.jsx(ui.Label, { htmlFor: "indexnow-key", children: "Ownership key" }),
                      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-wrap gap-2", children: [
                        /* @__PURE__ */ jsxRuntime.jsx(
                          ui.Input,
                          {
                            className: "min-w-0 flex-1",
                            id: "indexnow-key",
                            value: draft.key,
                            autoComplete: "off",
                            required: draft.enabled,
                            minLength: 8,
                            maxLength: 128,
                            pattern: "[A-Za-z0-9\\-]{8,128}",
                            onChange: (e) => update({ key: e.target.value })
                          }
                        ),
                        /* @__PURE__ */ jsxRuntime.jsx(
                          ui.Button,
                          {
                            type: "button",
                            variant: "secondary",
                            onClick: generateKey,
                            children: "Generate key"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntime.jsx(ui.Text, { size: "small", className: "text-ui-fg-subtle", children: "Paste an existing key or generate one. Saving a replacement changes the public verification file." })
                    ] })
                  ] }) : /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-center justify-between gap-3", children: [
                      /* @__PURE__ */ jsxRuntime.jsx(ui.Label, { htmlFor: "indexnow-existing", children: "Submit existing URLs on the first scan of this storefront" }),
                      /* @__PURE__ */ jsxRuntime.jsx(
                        ui.Switch,
                        {
                          id: "indexnow-existing",
                          checked: draft.submitExisting,
                          onCheckedChange: (submitExisting) => update({ submitExisting })
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "mt-3 flex flex-col gap-3", children: [
                      /* @__PURE__ */ jsxRuntime.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntime.jsx(ui.Label, { htmlFor: "indexnow-sitemap", children: "Sitemap path" }),
                        /* @__PURE__ */ jsxRuntime.jsx(
                          ui.Input,
                          {
                            id: "indexnow-sitemap",
                            required: true,
                            value: draft.sitemapPath,
                            onChange: (e) => update({ sitemapPath: e.target.value })
                          }
                        )
                      ] }),
                      [
                        ["product", "Product"],
                        ["product_category", "Category"],
                        ["product_collection", "Collection"]
                      ].map(([key, label]) => /* @__PURE__ */ jsxRuntime.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntime.jsxs(ui.Label, { htmlFor: "indexnow-" + key, children: [
                          label,
                          " URL prefix"
                        ] }),
                        /* @__PURE__ */ jsxRuntime.jsx(
                          ui.Input,
                          {
                            id: "indexnow-" + key,
                            required: true,
                            value: draft.routes[key],
                            onChange: (e) => update({
                              routes: {
                                ...draft.routes,
                                [key]: e.target.value
                              }
                            })
                          }
                        )
                      ] }, key))
                    ] })
                  ] }),
                  error && /* @__PURE__ */ jsxRuntime.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntime.jsx(ui.Alert, { variant: "error", role: "alert", children: error }),
                    /* @__PURE__ */ jsxRuntime.jsx(
                      ui.Button,
                      {
                        type: "button",
                        size: "small",
                        className: "mt-3",
                        variant: "secondary",
                        onClick: () => discard("Reload"),
                        children: "Reload settings"
                      }
                    )
                  ] })
                ] }) }),
                /* @__PURE__ */ jsxRuntime.jsxs(ui.Drawer.Footer, { children: [
                  /* @__PURE__ */ jsxRuntime.jsx(
                    ui.Button,
                    {
                      type: "button",
                      variant: "secondary",
                      disabled: busy,
                      onClick: () => discard("Cancel"),
                      children: "Cancel"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntime.jsx(
                    ui.Button,
                    {
                      type: "submit",
                      isLoading: busy,
                      disabled: busy || !dirty,
                      children: "Save settings"
                    }
                  )
                ] })
              ] })
            ]
          }
        )
      }
    )
  ] });
}
const config = adminSdk.defineRouteConfig({ label: "IndexNow" });
const widgetModule = { widgets: [] };
const routeModule = {
  routes: [
    {
      Component: IndexNowSettings,
      path: "/settings/indexnow",
      handle: { label: config.label, translationNs: config.translationNs, permissions: config.permissions }
    }
  ]
};
const menuItemModule = {
  menuItems: [
    {
      label: config.label,
      icon: void 0,
      path: "/settings/indexnow",
      nested: void 0,
      rank: void 0,
      translationNs: void 0,
      permissions: void 0
    }
  ]
};
const formModule = { customFields: {} };
const displayModule = {
  displays: {}
};
const i18nModule = { resources: {} };
const cellRendererModule = {};
const layoutModule = { layouts: [] };
const searchEntityModule = {};
const plugin = {
  widgetModule,
  routeModule,
  menuItemModule,
  formModule,
  displayModule,
  i18nModule,
  cellRendererModule,
  layoutModule,
  searchEntityModule
};
module.exports = plugin;
