// \0rolldown/runtime.js
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
	if (from && typeof from === "object" || typeof from === "function") {
		for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) {
			desc = __getOwnPropDesc(from, key);
			__defProp(to, key, {
				get: desc && desc.get && !desc.configurable ? desc.get : () => from[key],
				enumerable: !desc || desc.enumerable
			});
		}
	}
	return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
	value: mod,
	enumerable: true
}) : target, mod));
let _medusajs_admin_sdk = require("@medusajs/admin-sdk");
let _medusajs_ui = require("@medusajs/ui");
let _tanstack_react_query = require("@tanstack/react-query");
let react = require("react");
let _medusajs_icons = require("@medusajs/icons");
let react_jsx_runtime = require("react/jsx-runtime");
let _medusajs_js_sdk = require("@medusajs/js-sdk");
_medusajs_js_sdk = __toESM(_medusajs_js_sdk);
// src/admin/components/settings-section.tsx
function SettingsActions({ name, disabled, onEdit }) {
	const trigger = (0, react.useRef)(null), editing = (0, react.useRef)(false);
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_medusajs_ui.DropdownMenu, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.DropdownMenu.Trigger, {
		asChild: true,
		children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.IconButton, {
			ref: trigger,
			size: "small",
			variant: "transparent",
			"aria-label": `Actions for ${name}`,
			disabled,
			children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_icons.EllipsisHorizontal, {})
		})
	}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.DropdownMenu.Content, {
		onCloseAutoFocus: (event) => {
			if (editing.current) {
				event.preventDefault();
				editing.current = false;
			}
		},
		children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_medusajs_ui.DropdownMenu.Item, {
			className: "flex items-center gap-x-2",
			onSelect: () => {
				editing.current = true;
				onEdit(trigger.current);
			},
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_icons.PencilSquare, {}), "Edit"]
		})
	})] });
}
function SettingsCard({ title, description, action, children }) {
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_medusajs_ui.Container, {
		className: "divide-y p-0",
		children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			className: "flex items-start justify-between gap-x-4 px-6 py-4",
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Heading, {
				level: "h2",
				children: title
			}), description && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Text, {
				size: "small",
				className: "text-ui-fg-subtle",
				children: description
			})] }), action]
		}), children]
	});
}
function SettingsRow({ label, children }) {
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
		className: "grid grid-cols-2 gap-x-4 px-6 py-4",
		children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Text, {
			size: "small",
			leading: "compact",
			weight: "plus",
			className: "text-ui-fg-subtle",
			children: label
		}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
			className: "min-w-0 break-words text-ui-fg-subtle",
			children: typeof children === "string" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Text, {
				size: "small",
				leading: "compact",
				children
			}) : children
		})]
	});
}
function SettingsLoading({ title }) {
	return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsCard, {
		title,
		children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
			role: "status",
			"aria-label": `Loading ${title}`,
			className: "animate-pulse px-6 py-4",
			children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				className: "sr-only",
				children: "Loading…"
			}), [
				1,
				2,
				3
			].map((n) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "flex justify-between py-3",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "bg-ui-bg-component rounded-sm",
					style: {
						width: "30%",
						height: 16
					}
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "bg-ui-bg-component rounded-sm",
					style: {
						width: "40%",
						height: 16
					}
				})]
			}, n))]
		})
	});
}
// src/admin/lib/client.ts
var sdk = new _medusajs_js_sdk.default({
	baseUrl: typeof __BACKEND_URL__ === "string" ? __BACKEND_URL__ : "/",
	auth: {
		type: typeof __AUTH_TYPE__ === "string" ? __AUTH_TYPE__ : "session",
		jwtTokenStorageKey: typeof __JWT_TOKEN_STORAGE_KEY__ === "string" ? __JWT_TOKEN_STORAGE_KEY__ : void 0
	}
});
// src/admin/routes/settings/indexnow/page.tsx
var endpoint = "/admin/indexnow/settings";
var queryKey = ["indexnow-settings"];
function IndexNowSettings() {
	const query = (0, _tanstack_react_query.useQuery)({
		queryKey,
		queryFn: () => sdk.client.fetch(endpoint),
		retry: false
	});
	const cache = (0, _tanstack_react_query.useQueryClient)();
	const prompt = (0, _medusajs_ui.usePrompt)();
	const returnFocus = (0, react.useRef)(null);
	const [editor, setEditor] = (0, react.useState)(null);
	const [draft, setDraft] = (0, react.useState)(null);
	const [initial, setInitial] = (0, react.useState)(null);
	const [busy, setBusy] = (0, react.useState)(false);
	const [error, setError] = (0, react.useState)("");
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
		})) return;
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
		setDraft((value) => value && {
			...value,
			...patch
		});
		setError("");
	}
	function generateKey() {
		update({ key: Array.from(crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16)), (byte) => byte.toString(16).padStart(2, "0")).join("") });
	}
	async function save(event) {
		event.preventDefault();
		if (!draft || !saved?.canManage || busy) return;
		setBusy(true);
		setError("");
		try {
			const result = await sdk.client.fetch(endpoint, {
				method: "POST",
				body: draft
			});
			cache.setQueryData(queryKey, {
				...result,
				canManage: true
			});
			setEditor(null);
			_medusajs_ui.toast.success("IndexNow settings saved");
		} catch (e) {
			setError(e instanceof Error ? e.message : "Could not save settings. Reload and try again.");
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
			_medusajs_ui.toast.success("Hosted key verified");
		} catch (e) {
			_medusajs_ui.toast.error(e instanceof Error ? e.message : "Could not verify the hosted key.");
		} finally {
			setBusy(false);
		}
	}
	const actions = (section) => saved?.canManage && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsActions, {
		name: section,
		onEdit: (trigger) => begin(section, trigger)
	});
	const configured = Boolean(saved?.storefrontUrl && saved.key);
	const keyUrl = saved?.enabled ? saved.storefrontUrl + "/" + saved.key + ".txt" : null;
	return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
		className: "flex flex-col gap-y-6",
		children: [
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Heading, {
				level: "h1",
				children: "IndexNow"
			}),
			query.isPending ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsLoading, { title: "Connection" }) : query.isError || !saved ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsCard, {
				title: "Connection",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "px-6 py-4",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Alert, {
						variant: "error",
						children: "IndexNow settings could not be loaded."
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Button, {
						size: "small",
						className: "mt-3",
						variant: "secondary",
						onClick: () => query.refetch(),
						children: "Retry"
					})]
				})
			}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsCard, {
				title: "Connection",
				action: configured && actions("Connection"),
				children: !configured ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "px-6 py-8",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Text, {
						size: "small",
						className: "text-ui-fg-subtle",
						children: "No storefront configured."
					}), saved.canManage && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Button, {
						size: "small",
						className: "mt-3",
						variant: "secondary",
						onClick: (e) => begin("Connection", e.currentTarget),
						children: "Configure connection"
					})]
				}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsRow, {
						label: "Notifications",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Badge, {
							color: saved.enabled ? "green" : "grey",
							children: saved.enabled ? "Enabled" : "Disabled"
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsRow, {
						label: "Public storefront URL",
						children: saved.storefrontUrl || "—"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsRow, {
						label: "Published key location",
						children: keyUrl ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("a", {
							href: keyUrl,
							target: "_blank",
							rel: "noreferrer",
							className: "break-all text-ui-fg-interactive",
							children: keyUrl
						}) : "—"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsRow, {
						label: "Last verified",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Text, {
								size: "small",
								children: saved.verifiedAt ? new Date(saved.verifiedAt).toLocaleString() : "—"
							}), keyUrl && saved.canManage && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Button, {
								size: "small",
								variant: "secondary",
								type: "button",
								disabled: busy,
								onClick: verify,
								children: "Verify hosted key"
							})]
						})
					})
				] })
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(SettingsCard, {
				title: "Submissions",
				action: actions("Submissions"),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsRow, {
						label: "First scan",
						children: saved.submitExisting ? "Submit existing URLs" : "Record existing URLs"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsRow, {
						label: "Sitemap",
						children: saved.sitemapPath
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsRow, {
						label: "Product URL prefix",
						children: saved.routes.product
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsRow, {
						label: "Category URL prefix",
						children: saved.routes.product_category
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsRow, {
						label: "Collection URL prefix",
						children: saved.routes.product_collection
					})
				]
			})] }),
			/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Drawer, {
				open: Boolean(editor && saved?.canManage),
				onOpenChange: (open) => {
					if (!open) discard("Cancel");
				},
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_medusajs_ui.Drawer.Content, {
					onEscapeKeyDown: (event) => {
						event.preventDefault();
						event.stopImmediatePropagation();
						discard("Cancel");
					},
					onCloseAutoFocus: (event) => {
						event.preventDefault();
						returnFocus.current?.focus();
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_medusajs_ui.Drawer.Header, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Drawer.Title, { children: editor === "Connection" ? "Storefront connection" : "Submission settings" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Drawer.Description, {
						className: "sr-only",
						children: "Edit IndexNow settings."
					})] }), draft && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("form", {
						onSubmit: save,
						className: "flex min-h-0 flex-1 flex-col",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Drawer.Body, {
							className: "overflow-y-auto",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("fieldset", {
								disabled: busy,
								className: "flex flex-col gap-y-6",
								children: [editor === "Connection" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between gap-3",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Label, {
											htmlFor: "indexnow-enabled",
											children: "Enable IndexNow"
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Switch, {
											id: "indexnow-enabled",
											checked: draft.enabled,
											onCheckedChange: (enabled) => update({ enabled })
										})]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "flex flex-col gap-1",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Label, {
											htmlFor: "indexnow-origin",
											children: "Public storefront URL"
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Input, {
											id: "indexnow-origin",
											value: draft.storefrontUrl,
											type: "url",
											required: draft.enabled,
											placeholder: "https://shop.example.com",
											onChange: (e) => update({ storefrontUrl: e.target.value })
										})]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "flex flex-col gap-1",
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Label, {
												htmlFor: "indexnow-key",
												children: "Ownership key"
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap gap-2",
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Input, {
													className: "min-w-0 flex-1",
													id: "indexnow-key",
													value: draft.key,
													autoComplete: "off",
													required: draft.enabled,
													minLength: 8,
													maxLength: 128,
													pattern: "[A-Za-z0-9\\-]{8,128}",
													onChange: (e) => update({ key: e.target.value })
												}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Button, {
													type: "button",
													variant: "secondary",
													onClick: generateKey,
													children: "Generate key"
												})]
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Text, {
												size: "small",
												className: "text-ui-fg-subtle",
												children: "Paste an existing key or generate one. Saving a replacement changes the public verification file."
											})
										]
									})
								] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Label, {
										htmlFor: "indexnow-existing",
										children: "Submit existing URLs on the first scan of this storefront"
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Switch, {
										id: "indexnow-existing",
										checked: draft.submitExisting,
										onCheckedChange: (submitExisting) => update({ submitExisting })
									})]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "mt-3 flex flex-col gap-3",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Label, {
										htmlFor: "indexnow-sitemap",
										children: "Sitemap path"
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Input, {
										id: "indexnow-sitemap",
										required: true,
										value: draft.sitemapPath,
										onChange: (e) => update({ sitemapPath: e.target.value })
									})] }), [
										["product", "Product"],
										["product_category", "Category"],
										["product_collection", "Collection"]
									].map(([key, label]) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_medusajs_ui.Label, {
										htmlFor: "indexnow-" + key,
										children: [label, " URL prefix"]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Input, {
										id: "indexnow-" + key,
										required: true,
										value: draft.routes[key],
										onChange: (e) => update({ routes: {
											...draft.routes,
											[key]: e.target.value
										} })
									})] }, key))]
								})] }), error && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Alert, {
									variant: "error",
									role: "alert",
									children: error
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Button, {
									type: "button",
									size: "small",
									className: "mt-3",
									variant: "secondary",
									onClick: () => discard("Reload"),
									children: "Reload settings"
								})] })]
							})
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(_medusajs_ui.Drawer.Footer, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Button, {
							type: "button",
							variant: "secondary",
							disabled: busy,
							onClick: () => discard("Cancel"),
							children: "Cancel"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_medusajs_ui.Button, {
							type: "submit",
							isLoading: busy,
							disabled: busy || !dirty,
							children: "Save settings"
						})] })]
					})]
				})
			})
		]
	});
}
var config = (0, _medusajs_admin_sdk.defineRouteConfig)({ label: "IndexNow" });
// node_modules/@medusajs/admin-shared/dist/index.mjs
var PRODUCT_CUSTOM_FIELD_MODEL = "product";
var PRODUCT_CUSTOM_FIELD_FORM_ZONES = [
	"create",
	"edit",
	"organize",
	"attributes"
];
var PRODUCT_CUSTOM_FIELD_CREATE_FORM_TABS = ["general", "organize"];
var PRODUCT_CUSTOM_FIELD_FORM_TABS = [...PRODUCT_CUSTOM_FIELD_CREATE_FORM_TABS];
var PRODUCT_CUSTOM_FIELD_DISPLAY_ZONES = [
	"general",
	"organize",
	"attributes"
];
var PRODUCT_CUSTOM_FIELD_LINK_PATHS = [`${PRODUCT_CUSTOM_FIELD_MODEL}.$link`];
var PRODUCT_CUSTOM_FIELD_FORM_CONFIG_PATHS = [...PRODUCT_CUSTOM_FIELD_FORM_ZONES.map((form) => `${PRODUCT_CUSTOM_FIELD_MODEL}.${form}.$config`)];
var PRODUCT_CUSTOM_FIELD_FORM_FIELD_PATHS = [...PRODUCT_CUSTOM_FIELD_FORM_ZONES.flatMap((form) => {
	return form === "create" ? PRODUCT_CUSTOM_FIELD_CREATE_FORM_TABS.map((tab) => `${PRODUCT_CUSTOM_FIELD_MODEL}.${form}.${tab}.$field`) : [`${PRODUCT_CUSTOM_FIELD_MODEL}.${form}.$field`];
})];
var PRODUCT_CUSTOM_FIELD_DISPLAY_PATHS = [...PRODUCT_CUSTOM_FIELD_DISPLAY_ZONES.map((id) => `${PRODUCT_CUSTOM_FIELD_MODEL}.${id}.$display`)];
[...PRODUCT_CUSTOM_FIELD_DISPLAY_ZONES];
[...PRODUCT_CUSTOM_FIELD_FORM_ZONES];
[...PRODUCT_CUSTOM_FIELD_FORM_TABS];
[...PRODUCT_CUSTOM_FIELD_FORM_CONFIG_PATHS];
[...PRODUCT_CUSTOM_FIELD_FORM_FIELD_PATHS];
[...PRODUCT_CUSTOM_FIELD_DISPLAY_PATHS];
[...PRODUCT_CUSTOM_FIELD_LINK_PATHS];
var LEGACY_ORDER_INJECTION_ZONES = [
	"order.details.before",
	"order.details.after",
	"order.details.side.before",
	"order.details.side.after",
	"order.list.before",
	"order.list.after"
];
var ORDER_INJECTION_ZONES = [
	"order.details",
	"order.details.side",
	"order.list"
];
var LEGACY_CUSTOMER_INJECTION_ZONES = [
	"customer.details.before",
	"customer.details.after",
	"customer.details.side.before",
	"customer.details.side.after",
	"customer.list.before",
	"customer.list.after"
];
var CUSTOMER_INJECTION_ZONES = [
	"customer.details",
	"customer.details.side",
	"customer.list"
];
var LEGACY_CUSTOMER_GROUP_INJECTION_ZONES = [
	"customer_group.details.before",
	"customer_group.details.after",
	"customer_group.list.before",
	"customer_group.list.after"
];
var CUSTOMER_GROUP_INJECTION_ZONES = ["customer_group.details", "customer_group.list"];
var LEGACY_PRODUCT_INJECTION_ZONES = [
	"product.details.before",
	"product.details.after",
	"product.list.before",
	"product.list.after",
	"product.details.side.before",
	"product.details.side.after"
];
var PRODUCT_INJECTION_ZONES = [
	"product.details",
	"product.list",
	"product.details.side"
];
var LEGACY_PRODUCT_VARIANT_INJECTION_ZONES = [
	"product_variant.details.before",
	"product_variant.details.after",
	"product_variant.details.side.before",
	"product_variant.details.side.after"
];
var PRODUCT_VARIANT_INJECTION_ZONES = ["product_variant.details", "product_variant.details.side"];
var LEGACY_PRODUCT_COLLECTION_INJECTION_ZONES = [
	"product_collection.details.before",
	"product_collection.details.after",
	"product_collection.list.before",
	"product_collection.list.after"
];
var PRODUCT_COLLECTION_INJECTION_ZONES = ["product_collection.details", "product_collection.list"];
var LEGACY_PRODUCT_CATEGORY_INJECTION_ZONES = [
	"product_category.details.before",
	"product_category.details.after",
	"product_category.details.side.before",
	"product_category.details.side.after",
	"product_category.list.before",
	"product_category.list.after"
];
var PRODUCT_CATEGORY_INJECTION_ZONES = [
	"product_category.details",
	"product_category.details.side",
	"product_category.list"
];
var LEGACY_PRODUCT_OPTION_INJECTION_ZONES = [
	"product_option.details.before",
	"product_option.details.after",
	"product_option.details.side.before",
	"product_option.details.side.after",
	"product_option.list.before",
	"product_option.list.after"
];
var PRODUCT_OPTION_INJECTION_ZONES = ["product_option.details", "product_option.list"];
var LEGACY_PRODUCT_OPTION_VALUE_INJECTION_ZONES = ["product_option_value.details.before", "product_option_value.details.after"];
var PRODUCT_OPTION_VALUE_INJECTION_ZONES = ["product_option_value.details"];
var LEGACY_SHIPPING_OPTION_TYPE_INJECTION_ZONES = [
	"shipping_option_type.details.before",
	"shipping_option_type.details.after",
	"shipping_option_type.list.before",
	"shipping_option_type.list.after"
];
var SHIPPING_OPTION_TYPE_INJECTION_ZONES = ["shipping_option_type.details", "shipping_option_type.list"];
var LEGACY_PRODUCT_TYPE_INJECTION_ZONES = [
	"product_type.details.before",
	"product_type.details.after",
	"product_type.list.before",
	"product_type.list.after"
];
var PRODUCT_TYPE_INJECTION_ZONES = ["product_type.details", "product_type.list"];
var LEGACY_PRODUCT_TAG_INJECTION_ZONES = [
	"product_tag.details.before",
	"product_tag.details.after",
	"product_tag.list.before",
	"product_tag.list.after"
];
var PRODUCT_TAG_INJECTION_ZONES = ["product_tag.details", "product_tag.list"];
var LEGACY_PRICE_LIST_INJECTION_ZONES = [
	"price_list.details.before",
	"price_list.details.after",
	"price_list.details.side.before",
	"price_list.details.side.after",
	"price_list.list.before",
	"price_list.list.after"
];
var PRICE_LIST_INJECTION_ZONES = [
	"price_list.details",
	"price_list.details.side",
	"price_list.list"
];
var LEGACY_PROMOTION_INJECTION_ZONES = [
	"promotion.details.before",
	"promotion.details.after",
	"promotion.details.side.before",
	"promotion.details.side.after",
	"promotion.list.before",
	"promotion.list.after"
];
var PROMOTION_INJECTION_ZONES = [
	"promotion.details",
	"promotion.details.side",
	"promotion.list"
];
var LEGACY_CAMPAIGN_INJECTION_ZONES = [
	"campaign.details.before",
	"campaign.details.after",
	"campaign.details.side.before",
	"campaign.details.side.after",
	"campaign.list.before",
	"campaign.list.after"
];
var CAMPAIGN_INJECTION_ZONES = [
	"campaign.details",
	"campaign.details.side",
	"campaign.list"
];
var LEGACY_USER_INJECTION_ZONES = [
	"user.details.before",
	"user.details.after",
	"user.list.before",
	"user.list.after"
];
var USER_INJECTION_ZONES = ["user.details", "user.list"];
var LEGACY_STORE_INJECTION_ZONES = ["store.details.before", "store.details.after"];
var STORE_INJECTION_ZONES = ["store.details"];
var LEGACY_PROFILE_INJECTION_ZONES = ["profile.details.before", "profile.details.after"];
var PROFILE_INJECTION_ZONES = ["profile.details"];
var LEGACY_REGION_INJECTION_ZONES = [
	"region.details.before",
	"region.details.after",
	"region.list.before",
	"region.list.after"
];
var REGION_INJECTION_ZONES = ["region.details", "region.list"];
var LEGACY_SHIPPING_PROFILE_INJECTION_ZONES = [
	"shipping_profile.details.before",
	"shipping_profile.details.after",
	"shipping_profile.list.before",
	"shipping_profile.list.after"
];
var SHIPPING_PROFILE_INJECTION_ZONES = ["shipping_profile.details", "shipping_profile.list"];
var LEGACY_LOCATION_INJECTION_ZONES = [
	"location.details.before",
	"location.details.after",
	"location.details.side.before",
	"location.details.side.after",
	"location.list.before",
	"location.list.after",
	"location.list.side.before",
	"location.list.side.after"
];
var LOCATION_INJECTION_ZONES = [
	"location.details",
	"location.details.side",
	"location.list",
	"location.list.side"
];
var LOGIN_INJECTION_ZONES = ["login.before", "login.after"];
var LEGACY_SALES_CHANNEL_INJECTION_ZONES = [
	"sales_channel.details.before",
	"sales_channel.details.after",
	"sales_channel.list.before",
	"sales_channel.list.after"
];
var SALES_CHANNEL_INJECTION_ZONES = ["sales_channel.details", "sales_channel.list"];
var LEGACY_RESERVATION_INJECTION_ZONES = [
	"reservation.details.before",
	"reservation.details.after",
	"reservation.details.side.before",
	"reservation.details.side.after",
	"reservation.list.before",
	"reservation.list.after"
];
var RESERVATION_INJECTION_ZONES = [
	"reservation.details",
	"reservation.details.side",
	"reservation.list"
];
var LEGACY_API_KEY_INJECTION_ZONES = [
	"api_key.details.before",
	"api_key.details.after",
	"api_key.list.before",
	"api_key.list.after"
];
var API_KEY_INJECTION_ZONES = ["api_key.details", "api_key.list"];
var LEGACY_WORKFLOW_INJECTION_ZONES = [
	"workflow.details.before",
	"workflow.details.after",
	"workflow.list.before",
	"workflow.list.after"
];
var WORKFLOW_INJECTION_ZONES = ["workflow.details", "workflow.list"];
var SEARCH_INJECTION_ZONES = ["search.list"];
var LEGACY_TAX_INJECTION_ZONES = [
	"tax.details.before",
	"tax.details.after",
	"tax.list.before",
	"tax.list.after"
];
var TAX_INJECTION_ZONES = ["tax.details", "tax.list"];
var LEGACY_RETURN_REASON_INJECTION_ZONES = ["return_reason.list.before", "return_reason.list.after"];
var RETURN_REASON_INJECTION_ZONES = ["return_reason.list"];
var LEGACY_REFUND_REASON_INJECTION_ZONES = ["refund_reason.list.before", "refund_reason.list.after"];
var REFUND_REASON_INJECTION_ZONES = ["refund_reason.list"];
var LEGACY_INVENTORY_ITEM_INJECTION_ZONES = [
	"inventory_item.details.before",
	"inventory_item.details.after",
	"inventory_item.details.side.before",
	"inventory_item.details.side.after",
	"inventory_item.list.before",
	"inventory_item.list.after"
];
var INVENTORY_ITEM_INJECTION_ZONES = [
	"inventory_item.details",
	"inventory_item.details.side",
	"inventory_item.list"
];
var LEGACY_ROLE_INJECTION_ZONES = [
	"role.details.before",
	"role.details.after",
	"role.list.before",
	"role.list.after"
];
var ROLE_INJECTION_ZONES = ["role.details", "role.list"];
var LEGACY_POLICY_INJECTION_ZONES = [
	"policy.details.before",
	"policy.details.after",
	"policy.list.before",
	"policy.list.after"
];
var POLICY_INJECTION_ZONES = ["policy.details", "policy.list"];
var AUDIT_LOG_INJECTION_ZONES = ["audit_log.details", "audit_log.list"];
var EVENT_INJECTION_ZONES = [
	"event.details",
	"event.list",
	"delivered_event.details"
];
var LEGACY_DRAFT_ORDER_INJECTION_ZONES = [
	"draft_order.details.before",
	"draft_order.details.after",
	"draft_order.details.side.before",
	"draft_order.details.side.after",
	"draft_order.list.before",
	"draft_order.list.after"
];
var DRAFT_ORDER_INJECTION_ZONES = [
	"draft_order.details",
	"draft_order.details.side",
	"draft_order.list"
];
var LEGACY_STORE_CREDIT_ACCOUNT_INJECTION_ZONES = [
	"store_credit_account.details.before",
	"store_credit_account.details.after",
	"store_credit_account.details.side.before",
	"store_credit_account.details.side.after",
	"store_credit_account.list.before",
	"store_credit_account.list.after"
];
var STORE_CREDIT_ACCOUNT_INJECTION_ZONES = [
	"store_credit_account.details",
	"store_credit_account.details.side",
	"store_credit_account.list"
];
var LEGACY_GIFT_CARD_INJECTION_ZONES = [
	"gift_card.details.before",
	"gift_card.details.after",
	"gift_card.details.side.before",
	"gift_card.details.side.after",
	"gift_card.list.before",
	"gift_card.list.after",
	"gift_card.list.side.before",
	"gift_card.list.side.after"
];
var GIFT_CARD_INJECTION_ZONES = [
	"gift_card.details",
	"gift_card.details.side",
	"gift_card.list",
	"gift_card.list.side"
];
var LEGACY_GIFT_CARD_PRODUCT_INJECTION_ZONES = [
	"gift_card_product.details.before",
	"gift_card_product.details.after",
	"gift_card_product.details.side.before",
	"gift_card_product.details.side.after",
	"gift_card_product.list.before",
	"gift_card_product.list.after"
];
var GIFT_CARD_PRODUCT_INJECTION_ZONES = [
	"gift_card_product.details",
	"gift_card_product.details.side",
	"gift_card_product.list"
];
var PROPERTY_LABEL_INJECTION_ZONES = ["property_label.list"];
var TOPBAR_INJECTION_ZONES = ["topbar"];
var SIDEBAR_INJECTION_ZONES = ["sidebar.settings.before"];
[
	...LEGACY_ORDER_INJECTION_ZONES,
	...ORDER_INJECTION_ZONES,
	...LEGACY_CUSTOMER_INJECTION_ZONES,
	...CUSTOMER_INJECTION_ZONES,
	...LEGACY_CUSTOMER_GROUP_INJECTION_ZONES,
	...CUSTOMER_GROUP_INJECTION_ZONES,
	...LEGACY_PRODUCT_INJECTION_ZONES,
	...PRODUCT_INJECTION_ZONES,
	...LEGACY_PRODUCT_VARIANT_INJECTION_ZONES,
	...PRODUCT_VARIANT_INJECTION_ZONES,
	...LEGACY_PRODUCT_COLLECTION_INJECTION_ZONES,
	...PRODUCT_COLLECTION_INJECTION_ZONES,
	...LEGACY_PRODUCT_CATEGORY_INJECTION_ZONES,
	...PRODUCT_CATEGORY_INJECTION_ZONES,
	...LEGACY_PRODUCT_TYPE_INJECTION_ZONES,
	...PRODUCT_TYPE_INJECTION_ZONES,
	...LEGACY_PRODUCT_OPTION_INJECTION_ZONES,
	...PRODUCT_OPTION_INJECTION_ZONES,
	...LEGACY_PRODUCT_OPTION_VALUE_INJECTION_ZONES,
	...PRODUCT_OPTION_VALUE_INJECTION_ZONES,
	...LEGACY_SHIPPING_OPTION_TYPE_INJECTION_ZONES,
	...SHIPPING_OPTION_TYPE_INJECTION_ZONES,
	...LEGACY_PRODUCT_TAG_INJECTION_ZONES,
	...PRODUCT_TAG_INJECTION_ZONES,
	...LEGACY_PRICE_LIST_INJECTION_ZONES,
	...PRICE_LIST_INJECTION_ZONES,
	...LEGACY_PROMOTION_INJECTION_ZONES,
	...PROMOTION_INJECTION_ZONES,
	...LEGACY_USER_INJECTION_ZONES,
	...USER_INJECTION_ZONES,
	...LEGACY_STORE_INJECTION_ZONES,
	...STORE_INJECTION_ZONES,
	...LEGACY_PROFILE_INJECTION_ZONES,
	...PROFILE_INJECTION_ZONES,
	...LEGACY_REGION_INJECTION_ZONES,
	...REGION_INJECTION_ZONES,
	...LEGACY_SHIPPING_PROFILE_INJECTION_ZONES,
	...SHIPPING_PROFILE_INJECTION_ZONES,
	...LEGACY_LOCATION_INJECTION_ZONES,
	...LOCATION_INJECTION_ZONES,
	...LOGIN_INJECTION_ZONES,
	...LEGACY_SALES_CHANNEL_INJECTION_ZONES,
	...SALES_CHANNEL_INJECTION_ZONES,
	...LEGACY_RESERVATION_INJECTION_ZONES,
	...RESERVATION_INJECTION_ZONES,
	...LEGACY_API_KEY_INJECTION_ZONES,
	...API_KEY_INJECTION_ZONES,
	...LEGACY_WORKFLOW_INJECTION_ZONES,
	...WORKFLOW_INJECTION_ZONES,
	...SEARCH_INJECTION_ZONES,
	...LEGACY_CAMPAIGN_INJECTION_ZONES,
	...CAMPAIGN_INJECTION_ZONES,
	...LEGACY_TAX_INJECTION_ZONES,
	...TAX_INJECTION_ZONES,
	...LEGACY_RETURN_REASON_INJECTION_ZONES,
	...RETURN_REASON_INJECTION_ZONES,
	...LEGACY_REFUND_REASON_INJECTION_ZONES,
	...REFUND_REASON_INJECTION_ZONES,
	...LEGACY_INVENTORY_ITEM_INJECTION_ZONES,
	...INVENTORY_ITEM_INJECTION_ZONES,
	...LEGACY_ROLE_INJECTION_ZONES,
	...ROLE_INJECTION_ZONES,
	...LEGACY_POLICY_INJECTION_ZONES,
	...POLICY_INJECTION_ZONES,
	...AUDIT_LOG_INJECTION_ZONES,
	...EVENT_INJECTION_ZONES,
	...LEGACY_DRAFT_ORDER_INJECTION_ZONES,
	...DRAFT_ORDER_INJECTION_ZONES,
	...LEGACY_STORE_CREDIT_ACCOUNT_INJECTION_ZONES,
	...STORE_CREDIT_ACCOUNT_INJECTION_ZONES,
	...LEGACY_GIFT_CARD_INJECTION_ZONES,
	...GIFT_CARD_INJECTION_ZONES,
	...LEGACY_GIFT_CARD_PRODUCT_INJECTION_ZONES,
	...GIFT_CARD_PRODUCT_INJECTION_ZONES,
	...TOPBAR_INJECTION_ZONES,
	...SIDEBAR_INJECTION_ZONES,
	...PROPERTY_LABEL_INJECTION_ZONES
];
var plugin = {
	widgetModule: { widgets: [] },
	routeModule: { routes: [{
		Component: IndexNowSettings,
		path: "/settings/indexnow",
		handle: {
			label: config.label,
			translationNs: config.translationNs,
			permissions: config.permissions
		}
	}] },
	menuItemModule: { menuItems: [{
		label: config.label,
		icon: void 0,
		path: "/settings/indexnow",
		nested: void 0,
		rank: void 0,
		translationNs: void 0,
		permissions: void 0
	}] },
	formModule: { customFields: {} },
	displayModule: { displays: {} },
	i18nModule: { resources: {} },
	cellRendererModule: {},
	layoutModule: { layouts: [] },
	searchEntityModule: {}
};
module.exports = plugin;
