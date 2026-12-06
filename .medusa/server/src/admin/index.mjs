import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { defineRouteConfig } from "@medusajs/admin-sdk";
import { Container, Heading, Text, DropdownMenu, IconButton, usePrompt, Alert, Button, Badge, Drawer, Label, Switch, Input, toast } from "@medusajs/ui";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useRef, useState } from "react";
import { EllipsisHorizontal, PencilSquare } from "@medusajs/icons";
import Medusa from "@medusajs/js-sdk";
function SettingsActions({
  name,
  disabled,
  onEdit
}) {
  const trigger = useRef(null), editing = useRef(false);
  return /* @__PURE__ */ jsxs(DropdownMenu, { children: [
    /* @__PURE__ */ jsx(DropdownMenu.Trigger, { asChild: true, children: /* @__PURE__ */ jsx(
      IconButton,
      {
        ref: trigger,
        size: "small",
        variant: "transparent",
        "aria-label": `Actions for ${name}`,
        disabled,
        children: /* @__PURE__ */ jsx(EllipsisHorizontal, {})
      }
    ) }),
    /* @__PURE__ */ jsx(
      DropdownMenu.Content,
      {
        onCloseAutoFocus: (event) => {
          if (editing.current) {
            event.preventDefault();
            editing.current = false;
          }
        },
        children: /* @__PURE__ */ jsxs(
          DropdownMenu.Item,
          {
            className: "flex items-center gap-x-2",
            onSelect: () => {
              editing.current = true;
              onEdit(trigger.current);
            },
            children: [
              /* @__PURE__ */ jsx(PencilSquare, {}),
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
  return /* @__PURE__ */ jsxs(Container, { className: "divide-y p-0", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between gap-x-4 px-6 py-4", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx(Heading, { level: "h2", children: title }),
        description && /* @__PURE__ */ jsx(Text, { size: "small", className: "text-ui-fg-subtle", children: description })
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
  return /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-x-4 px-6 py-4", children: [
    /* @__PURE__ */ jsx(
      Text,
      {
        size: "small",
        leading: "compact",
        weight: "plus",
        className: "text-ui-fg-subtle",
        children: label
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "min-w-0 break-words text-ui-fg-subtle", children: typeof children === "string" ? /* @__PURE__ */ jsx(Text, { size: "small", leading: "compact", children }) : children })
  ] });
}
function SettingsLoading({ title }) {
  return /* @__PURE__ */ jsx(SettingsCard, { title, children: /* @__PURE__ */ jsxs(
    "div",
    {
      role: "status",
      "aria-label": `Loading ${title}`,
      className: "animate-pulse px-6 py-4",
      children: [
        /* @__PURE__ */ jsx("span", { className: "sr-only", children: "Loading…" }),
        [1, 2, 3].map((n) => /* @__PURE__ */ jsxs("div", { className: "flex justify-between py-3", children: [
          /* @__PURE__ */ jsx(
            "div",
            {
              className: "bg-ui-bg-component rounded",
              style: { width: "30%", height: 16 }
            }
          ),
          /* @__PURE__ */ jsx(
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
const sdk = new Medusa({
  baseUrl: typeof __BACKEND_URL__ === "string" ? __BACKEND_URL__ : "/",
  auth: {
    type: typeof __AUTH_TYPE__ === "string" ? __AUTH_TYPE__ : "session",
    jwtTokenStorageKey: typeof __JWT_TOKEN_STORAGE_KEY__ === "string" ? __JWT_TOKEN_STORAGE_KEY__ : void 0
  }
});
const endpoint = "/admin/indexnow/settings";
const queryKey = ["indexnow-settings"];
function IndexNowSettings() {
  const query = useQuery({
    queryKey,
    queryFn: () => sdk.client.fetch(endpoint),
    retry: false
  });
  const cache = useQueryClient();
  const prompt = usePrompt();
  const returnFocus = useRef(null);
  const [editor, setEditor] = useState(null);
  const [draft, setDraft] = useState(null);
  const [initial, setInitial] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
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
      toast.success("IndexNow settings saved");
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
      toast.success("Hosted key verified");
    } catch (e) {
      toast.error(
        e instanceof Error ? e.message : "Could not verify the hosted key."
      );
    } finally {
      setBusy(false);
    }
  }
  const actions = (section) => saved?.canManage && /* @__PURE__ */ jsx(
    SettingsActions,
    {
      name: section,
      onEdit: (trigger) => begin(section, trigger)
    }
  );
  const configured = Boolean(saved?.storefrontUrl && saved.key);
  const keyUrl = saved?.enabled ? saved.storefrontUrl + "/" + saved.key + ".txt" : null;
  return /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-y-6", children: [
    /* @__PURE__ */ jsx(Heading, { level: "h1", children: "IndexNow" }),
    query.isPending ? /* @__PURE__ */ jsx(SettingsLoading, { title: "Connection" }) : query.isError || !saved ? /* @__PURE__ */ jsx(SettingsCard, { title: "Connection", children: /* @__PURE__ */ jsxs("div", { className: "px-6 py-4", children: [
      /* @__PURE__ */ jsx(Alert, { variant: "error", children: "IndexNow settings could not be loaded." }),
      /* @__PURE__ */ jsx(
        Button,
        {
          size: "small",
          className: "mt-3",
          variant: "secondary",
          onClick: () => query.refetch(),
          children: "Retry"
        }
      )
    ] }) }) : /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(
        SettingsCard,
        {
          title: "Connection",
          action: configured && actions("Connection"),
          children: !configured ? /* @__PURE__ */ jsxs("div", { className: "px-6 py-8", children: [
            /* @__PURE__ */ jsx(Text, { size: "small", className: "text-ui-fg-subtle", children: "No storefront configured." }),
            saved.canManage && /* @__PURE__ */ jsx(
              Button,
              {
                size: "small",
                className: "mt-3",
                variant: "secondary",
                onClick: (e) => begin("Connection", e.currentTarget),
                children: "Configure connection"
              }
            )
          ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsx(SettingsRow, { label: "Notifications", children: /* @__PURE__ */ jsx(Badge, { color: saved.enabled ? "green" : "grey", children: saved.enabled ? "Enabled" : "Disabled" }) }),
            /* @__PURE__ */ jsx(SettingsRow, { label: "Public storefront URL", children: saved.storefrontUrl || "—" }),
            /* @__PURE__ */ jsx(SettingsRow, { label: "Published key location", children: keyUrl ? /* @__PURE__ */ jsx(
              "a",
              {
                href: keyUrl,
                target: "_blank",
                rel: "noreferrer",
                className: "break-all text-ui-fg-interactive",
                children: keyUrl
              }
            ) : "—" }),
            /* @__PURE__ */ jsx(SettingsRow, { label: "Last verified", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
              /* @__PURE__ */ jsx(Text, { size: "small", children: saved.verifiedAt ? new Date(saved.verifiedAt).toLocaleString() : "—" }),
              keyUrl && saved.canManage && /* @__PURE__ */ jsx(
                Button,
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
      /* @__PURE__ */ jsxs(SettingsCard, { title: "Submissions", action: actions("Submissions"), children: [
        /* @__PURE__ */ jsx(SettingsRow, { label: "First scan", children: saved.submitExisting ? "Submit existing URLs" : "Record existing URLs" }),
        /* @__PURE__ */ jsx(SettingsRow, { label: "Sitemap", children: saved.sitemapPath }),
        /* @__PURE__ */ jsx(SettingsRow, { label: "Product URL prefix", children: saved.routes.product }),
        /* @__PURE__ */ jsx(SettingsRow, { label: "Category URL prefix", children: saved.routes.product_category }),
        /* @__PURE__ */ jsx(SettingsRow, { label: "Collection URL prefix", children: saved.routes.product_collection })
      ] })
    ] }),
    /* @__PURE__ */ jsx(
      Drawer,
      {
        open: Boolean(editor && saved?.canManage),
        onOpenChange: (open) => {
          if (!open) void discard("Cancel");
        },
        children: /* @__PURE__ */ jsxs(
          Drawer.Content,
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
              /* @__PURE__ */ jsxs(Drawer.Header, { children: [
                /* @__PURE__ */ jsx(Drawer.Title, { children: editor === "Connection" ? "Storefront connection" : "Submission settings" }),
                /* @__PURE__ */ jsx(Drawer.Description, { className: "sr-only", children: "Edit IndexNow settings." })
              ] }),
              draft && /* @__PURE__ */ jsxs("form", { onSubmit: save, className: "flex min-h-0 flex-1 flex-col", children: [
                /* @__PURE__ */ jsx(Drawer.Body, { className: "overflow-y-auto", children: /* @__PURE__ */ jsxs("fieldset", { disabled: busy, className: "flex flex-col gap-y-6", children: [
                  editor === "Connection" ? /* @__PURE__ */ jsxs(Fragment, { children: [
                    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-3", children: [
                      /* @__PURE__ */ jsx(Label, { htmlFor: "indexnow-enabled", children: "Enable IndexNow" }),
                      /* @__PURE__ */ jsx(
                        Switch,
                        {
                          id: "indexnow-enabled",
                          checked: draft.enabled,
                          onCheckedChange: (enabled) => update({ enabled })
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-1", children: [
                      /* @__PURE__ */ jsx(Label, { htmlFor: "indexnow-origin", children: "Public storefront URL" }),
                      /* @__PURE__ */ jsx(
                        Input,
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
                    /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-1", children: [
                      /* @__PURE__ */ jsx(Label, { htmlFor: "indexnow-key", children: "Ownership key" }),
                      /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-2", children: [
                        /* @__PURE__ */ jsx(
                          Input,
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
                        /* @__PURE__ */ jsx(
                          Button,
                          {
                            type: "button",
                            variant: "secondary",
                            onClick: generateKey,
                            children: "Generate key"
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsx(Text, { size: "small", className: "text-ui-fg-subtle", children: "Paste an existing key or generate one. Saving a replacement changes the public verification file." })
                    ] })
                  ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
                    /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between gap-3", children: [
                      /* @__PURE__ */ jsx(Label, { htmlFor: "indexnow-existing", children: "Submit existing URLs on the first scan of this storefront" }),
                      /* @__PURE__ */ jsx(
                        Switch,
                        {
                          id: "indexnow-existing",
                          checked: draft.submitExisting,
                          onCheckedChange: (submitExisting) => update({ submitExisting })
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxs("div", { className: "mt-3 flex flex-col gap-3", children: [
                      /* @__PURE__ */ jsxs("div", { children: [
                        /* @__PURE__ */ jsx(Label, { htmlFor: "indexnow-sitemap", children: "Sitemap path" }),
                        /* @__PURE__ */ jsx(
                          Input,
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
                      ].map(([key, label]) => /* @__PURE__ */ jsxs("div", { children: [
                        /* @__PURE__ */ jsxs(Label, { htmlFor: "indexnow-" + key, children: [
                          label,
                          " URL prefix"
                        ] }),
                        /* @__PURE__ */ jsx(
                          Input,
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
                  error && /* @__PURE__ */ jsxs("div", { children: [
                    /* @__PURE__ */ jsx(Alert, { variant: "error", role: "alert", children: error }),
                    /* @__PURE__ */ jsx(
                      Button,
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
                /* @__PURE__ */ jsxs(Drawer.Footer, { children: [
                  /* @__PURE__ */ jsx(
                    Button,
                    {
                      type: "button",
                      variant: "secondary",
                      disabled: busy,
                      onClick: () => discard("Cancel"),
                      children: "Cancel"
                    }
                  ),
                  /* @__PURE__ */ jsx(
                    Button,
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
const config = defineRouteConfig({ label: "IndexNow" });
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
export {
  plugin as default
};
