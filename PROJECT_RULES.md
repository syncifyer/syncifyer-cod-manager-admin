# Project Rules: Syncifyer COD Manager Admin App

_Mandatory for every change. This project follows the reference project
`../../../frontend-embedded_version_1_1` (private, outside this repo) (same structure, same patterns).
When unsure how to do something, look at how the reference does it and do the same._

---

## 1. Stack

| Area | Rule |
|---|---|
| Language | **TypeScript** (`.ts` / `.tsx`), `strict: true`. No `any` (use `unknown` / proper types). |
| UI | **React** function components written as **arrow functions**: `const MyComponent = () => { … }; export default MyComponent;` Never `function MyComponent()`. Hooks too: `export const useSomething = () => { … }`. |
| Styling | **Tailwind CSS only.** No MUI / Emotion / other UI kits. |
| Icons | **Google Material Symbols (Outlined)** — https://fonts.google.com/icons — via the `MaterialIcon` component. |
| API calls | **axios** through `src/api/axiosClient.tsx` + the **`useApiRequest`** hook. |
| Routing | **react-router-dom** with `HashRouter` (embedded in wp-admin). |
| Forms | **formik** + **yup** (schemas in `src/yupSchemas/`). |
| Build | Vite library mode, IIFE: `src/main.tsx` → `dist/main.js` + `dist/main.css`. |
| React in production | WordPress's React (`React`, `ReactDOM`, `ReactJSXRuntime` globals, WP 6.6+). React is external in `vite.config.ts`. |
| Translations | `wp.i18n` via `src/i18n`. |

Allowed runtime packages: `react`, `react-dom`, `axios`, `react-router-dom`, `formik`, `yup`.
**Any other package needs approval.**

---

## 2. Folder structure (same as reference)

```
src/
├── main.tsx               createRoot + HashRouter, mounts on #syncod-admin-root
├── App.tsx                Providers (SnackbarProvider) + AppRoutes
├── index.css              Tailwind + Material Symbols @font-face + scoped base styles
├── api/
│   ├── axiosClient.tsx    axios instance: baseURL, X-WP-Nonce, error interceptor → snackbar
│   ├── mockAdapter.ts     axios adapter with demo data (only when api_mode = "mock")
│   └── mockData.ts
├── hooks/                 useApiRequest, useSettingsForm, useUnsavedChangesWarning
├── contexts/              SnackbarContext (Provider + useSnackbar in the same file)
├── services/              snackBarService (showSnackbarMessage for non-React code)
├── config/                appConfig, apiEndpoints, navigations, globalAssets, materialIcons.json
├── routes/                index.tsx (React.lazy pages), route.tsx (AppRoutes)
├── layouts/               PageLayout (Header + <Outlet/>), Header (navigation)
├── components/
│   ├── index.tsx          Barrel: WithSuspense(lazy(() => import(...)))
│   ├── form/              FormInput, FormSelect, FormTextarea, FormSwitch, IosSwitch, CommonError
│   ├── popups/            WithSuspence
│   └── *.tsx              PrimaryBtn, PrimaryHeading, CustomLabel, HelperText, FormGroupWrapper,
│                          CustomChip, CustomAlert, MaterialIcon, CircularProgress, PageLoading,
│                          SaveBar, SettingsFormLayout
├── pages/<feature>/       <Feature>.tsx + sub-folders for form sections (like promotion-form/)
├── types/                 settings.ts, status.ts, global.d.ts
├── yupSchemas/            yupSchemas.ts (shared rules), settingsSchemas.ts
└── i18n/                  __, _x, _n, sprintf, isRTL
```

Import alias: `src/...` (e.g. `import { FormInput } from "src/components";`).

---

## 3. Components

1. Every small UI item is its **own component** in `src/components/` and reused everywhere.
   Change it once → it changes everywhere.
2. Pages **never** use raw `<button>`, `<input>`, `<select>`, `<textarea>` — use `PrimaryBtn`,
   `FormInput`, `FormSelect`, `FormTextarea`, `FormSwitch`, `IosSwitch`.
3. Form fields are bound to formik by `name` (dot paths like `"fee.amount"`) using `useField`.
4. Form sections read state with `useFormikContext` (like the reference's `promotion-form/*`).
5. Each settings section is wrapped in `FormGroupWrapper` (title, description, help link).
6. Variants via props (`<PrimaryBtn variant="outlined" color="error">`), never copies.
7. Props typed with an `interface <Name>Props`.
8. Accessibility: label `htmlFor` + `id`, `role="switch"` / `aria-*`, visible focus ring.

### 3a. Settings page UI kit (use these on every page)

| Component | Use for |
|---|---|
| `PrimaryHeading` | Page title + optional "How it works?" link (`helpLink`) |
| `FormGroupWrapper` | Section card: header strip with `icon`, `title`, `description`; body; optional `note` footer |
| `DependentFields` | Fields controlled by an option, shown **directly under it** (indent + guide line), only while it is on. `under="switch" \| "radio"` |
| `FieldRow` | Related peer fields in one compact left-aligned row (e.g. Minimum / Maximum / Free over) |
| `FieldGrid` | Read-only data in columns (Dashboard). Not for form inputs |
| `FormSwitch` | **Every Yes/No (boolean) setting is a toggle** (IosSwitch + label + ⓘ). Never radios for Yes/No |
| `FormRadioGroup` | Inline radio buttons for choices with several options (e.g. Fixed amount / Percentage) |
| `FormRadioCards` | Options with a title + description, shown as cards |
| `FormInput` / `FormSelect` / `FormTextarea` | Inputs; shared look in `form/inputClasses.ts` |
| `ReadOnlyField` | Label + value that can't be edited (optional link) |
| `InfoTooltip` | ⓘ help next to a label. Use the `tooltip` prop on fields instead of help text below them |
| `CustomChip`, `CustomAlert` | Status badges, notices |
| `SettingsFormLayout` + `SaveBar` | Page frame for settings forms (loading, error). `SaveBar` = contextual save bar: appears only with unsaved changes, rendered (portal) **over the sticky top navigation bar**: "Unsaved changes" + Discard + Save |

**Navigation:** sticky (below the wp-admin bar) full-width **white** top bar like WooCommerce's own admin pages
(`layouts/Header.tsx`, `bg-white`, bottom border `divider`, 44px): Syncifyer logo (29×25) + "Syncifyer" (14px semibold) /
"COD Manager" (10.5px muted), then 13.5px tabs; active tab = `text-primary` semibold + 3px `primary` underline.
Content at 90% width. (Changed from the reference app's dark-blue bar so the colour logo stays readable.)
The wp-admin submenu also opens the same routes.

**Look = the high-resolution reference screenshot (measured at 2x, values in CSS px):**
page bg #EEEEEE · page title 19px bold #000 + "How it works?" 14px semibold primary ·
section card border #E3E8EE, radius 8, 16px apart · header strip #F7F9FB 54px high, divider #EFF1F4,
icon box 32px #E8F1F7 with 20px primary icon · section title 15px semibold #1C1E21, description 13px #5E6468 ·
body padding 16px, 24px between fields, 32px between columns · labels 14px #212529 + 16px ⓘ ·
radios 16px circle (1.5px primary outline, 8px dot), text 14px (#000, selected primary), 38px apart ·
inputs 40px high, 14px text, border #C6C6C6, radius 6, disabled #F1F1F1 · read-only values 14px semibold #111 ·
save: Shopify-style contextual save bar (see below).
Before saying a screen is done, rebuild it next to the reference at the same scale and compare.

**One switch per feature.** Each feature has exactly one on/off setting, its own `enabled` key
(`fee.enabled`, `rules.enabled`, `confirmation.enabled`; `tracking.enabled` comes with refused order tracking in v1.1),
shown as the first toggle in that feature's section, with everything else under it in
`<DependentFields>`. Never add a second switch for the same feature elsewhere (no "modules" list).

**Layout:** one setting per row, top to bottom. A dependent field never goes into another column:
it goes inside `<DependentFields>` right under its controlling option. Inputs are sized to content
(`width`: `sm` 240px default for numbers, `md` 420px default for text, `lg` 720px default for textareas).

**Dependent fields: HIDE, never disable.** When a toggle is off, every field (or whole section) that
depends on it is not rendered at all (`{enabled && …}` or `if (!enabled) return null;` in the section).
Their validation must also be skipped while hidden (`whenOn()` in `yupSchemas/settingsSchemas.ts`),
so a hidden value can never block saving.
The reference screenshots are for **look only**, not behaviour.

Every field label is phrased as in the reference UI (often a question: "Is the fee taxable?") and has a
`tooltip` explaining it.

## 4. Icons (Google Material Symbols)

- Use `<MaterialIcon name="settings" size={20} />` — never `<img>` icons or inline SVG.
- The font is **bundled** (wordpress.org forbids loading fonts from Google's CDN) and contains
  **only** the icons listed in `src/config/materialIcons.json`.
- New icon: find the name on https://fonts.google.com/icons → add it to `materialIcons.json`
  → run `npm run icons`. The `name` prop is type-checked against that list.

## 5. API

1. **Never** call `fetch` or `axios` directly in components. Use `useApiRequest`:
   ```ts
   const { response, loading, refetch } = useApiRequest<StoreStatus>({
     url: ApiEndpoints.status,
     method: "GET",
     onSuccess: (data) => setStatus(data),
   });
   // Manual call (submit): useApiRequest({ url, method: "POST", skip: true }) → refetch({ data })
   ```
2. Paths live in `src/config/apiEndpoints.ts`.
3. Errors are shown by the axios interceptor through the snackbar — don't show them again in pages.
4. `appConfig.api_mode` (from `window.SYNCOD_EMBEDDED` or `.env`) picks the backend: `wp` (plugin REST API + nonce),
   `cloud` (future Syncifyer API + Bearer token), `mock` (dev demo data via axios adapter).
5. Settings pages use `useSettingsForm(sections, schema)` (load → formik → save → snackbar).

## 6. Styling (Tailwind)

1. Colours, shadows, z-index are **tokens** in `tailwind.config.js` (reference palette:
   primary `#195279`). Use `bg-primary`, `text-content-muted`, `border-border`… never
   `text-[#195279]` in components.
2. Scoped: `important: '#syncod-admin-root'`, `preflight: false`, `container: false`. Never add
   global CSS that affects other wp-admin screens.
3. RTL: logical classes `ms-/me-/ps-/pe-/start-/end-` (not `ml-/mr-/pl-/pr-/left-/right-`).

## 7. i18n (multiple languages)

1. Every visible string: `__("Text", "syncifyer-cod-manager")` from `src/i18n`.
2. Always the literal text domain `"syncifyer-cod-manager"` (needed by `wp i18n make-pot`).
3. Never concatenate translations — use `sprintf` placeholders. Add a `// translators:` comment
   above strings with placeholders.
4. Yup messages: schemas are functions (`getFeeSchema()`) so messages are translated at use time.
5. The build keeps identifiers unminified so `__()` calls survive in `main.js`. Don't change this.

## 7a. Null safety (the app must never crash)

1. Read nested/external data with optional chaining and a fallback:
   `values?.fee?.enabled`, `status?.cod?.settings ?? null`, `status?.php_version || "—"`.
   This applies to **API responses, formik values, `window.*` config and props that can be missing**.
2. Lookup maps keyed by a prop always have a fallback: `iconConfig[type] ?? iconConfig.info`.
3. Form controls never get `undefined`: `value={field?.value ?? ""}`, `checked={!!field?.value}`.
4. Settings from the API are merged over `config/defaultSettings.ts`, so every field always exists.
5. Never render a form before its data is loaded; on load error show `CustomAlert` + "Try again"
   (never fall back to defaults on a failed load: saving would overwrite the real settings).
6. Optional props are typed optional (`settings?: Partial<Settings> | null`) and handled inside.
7. **Error boundaries** (`components/ErrorBoundary.tsx`): one around every page (in `PageLayout`,
   reset on route change) and one around the whole app (in `App.tsx`). A crash shows `ErrorFallback`
   ("Try again" / "Reload page") instead of a blank screen. `ErrorBoundary` is the **only class
   component allowed** (React has no hook for error boundaries).
   Boundaries do not catch errors in event handlers or async code: those still need try/catch
   (API errors are already handled by `useApiRequest` + the axios interceptor).

## 8. Code style

- `npm run typecheck` and `npm run lint` must pass before `npm run build`.
- Prettier on save (`.prettierrc`).
- Names: components `PascalCase`, hooks `useCamelCase`, constants `UPPER_SNAKE_CASE` or
  `PascalCase` objects (like the reference's `ApiEndpoints`).
- No `console.log` in committed code; no commented-out code.

## 9. Build & plugin

| Command | Purpose |
|---|---|
| `npm run dev` | http://localhost:5173 with demo data (mock adapter) |
| `npm run typecheck` / `npm run lint` | Checks |
| `npm run build` | `dist/main.js` + `dist/main.css` |
| `npm run build:plugin` | Build + copy `main.js`/`main.css` to `../plugin/assets/admin/` |
| `npm run icons` | Re-download the icon font subset |

Never edit `plugin/assets/admin/` by hand.

The plugin ships only the build. This repo stays **private until the wordpress.org release**, then it
**must be made public** (before submitting the plugin for review): the plugin's `readme.txt` "Source Code"
section links to it (wordpress.org guideline 4 — compiled code needs reachable source).

## 10. Environment (.env) — same idea as the reference

| File | Used by | Contents |
|---|---|---|
| `.env.development` | `npm run dev` | `VITE_IS_EMBEDDED=0`, `VITE_API_MODE=mock\|wp`, `VITE_API_URL` |
| `.env.development.local` | `npm run dev` (git-ignored) | Secrets: `VITE_WP_APP_USER`, `VITE_WP_APP_PASSWORD` (see `.env.example`) |
| `.env.production` | `npm run build` | `VITE_IS_EMBEDDED=1`, `VITE_REMOVE_CONSOLE=true` |

- `VITE_IS_EMBEDDED=1` → `HashRouter`, config from `window.SYNCOD_EMBEDDED` (printed by the plugin's
  `EmbeddedApp.php` with `wp_localize_script`), auth = logged-in cookie + `X-WP-Nonce`.
- `VITE_IS_EMBEDDED=0` → `BrowserRouter`, config from env; `mock` = demo data, `wp` = real site with an
  application password.
- Site-specific values (REST URL, nonce, currency) never go in `.env` files — the plugin provides them.
- Read env only in `src/config/appConfig.ts`; the rest of the app uses `appConfig` / `isEmbedded`.

## 11. Plugin side (reference: `class-wp-gsf-embedded.php`, `helper.php`)

- `plugin/config/const.php`: `SYNCOD_ADMIN_SLUG`, `SYNCOD_EMBEDDED_APP` (screens that load the app).
- `Admin/AdminMenu.php`: top-level menu; submenus are `syncifyer-cod#/<route>`; renders `#syncod-admin-root`.
- `Admin/EmbeddedApp.php`: enqueues `main.js`/`main.css`, `wp_localize_script('SYNCOD_EMBEDDED')`,
  translations, hides admin notices on the app screen.
- New React route → add it to `routes/route.tsx`, `config/navigations.tsx` **and** `AdminMenu::submenus()`.
  Keys in `EmbeddedApp::embedded_config()` must match `SyncodEmbedded` in `src/types/global.d.ts`.

## 12. Working agreement

- Follow the reference project. Don't invent a different pattern.
- No new packages, stack changes, PHP plugin changes or new features without approval.
- No git commits/pushes unless asked.
