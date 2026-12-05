# Syncifyer COD Manager — Admin App

React + TypeScript + Tailwind admin screen for the **Syncifyer COD Manager** WordPress plugin.
The build output is copied into the plugin repo (`../plugin`). Rules: see [`PROJECT_RULES.md`](PROJECT_RULES.md).

## Requirements

- Node 20+ and npm

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Standalone dev server at http://localhost:5173 with **mock data** (no WordPress needed) |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | ESLint |
| `npm run build` | Typecheck + build `dist/main.js` and `dist/main.css` |
| `npm run build:plugin` | Build, then copy `main.js` + `main.css` to `../plugin/assets/admin/` |
| `npm run icons` | Download the Material Symbols font with only the icons in `src/config/materialIcons.json` |

## How it runs inside WordPress

- The plugin page (admin menu → Syncifyer COD) renders `<div id="syncod-admin-root">` and loads
  `assets/admin/main.js` + `main.css`.
- React is **not bundled**: the build uses WordPress's own React (`react`, `react-dom`,
  `react-jsx-runtime` script handles, WordPress 6.6+). Translations use `wp-i18n`.
- The plugin passes config in `window.SYNCOD_EMBEDDED` via `wp_localize_script` (REST URL, nonce, currency, locale, `api_mode`).

## Environment

- `.env.development` (`npm run dev`): `VITE_IS_EMBEDDED=0`, `VITE_API_MODE=mock` (demo data).
  To use a real local WordPress instead, copy `.env.example` to `.env.development.local` and set
  `VITE_API_MODE=wp`, `VITE_API_URL` and an application password.
- `.env.production` (`npm run build`): `VITE_IS_EMBEDDED=1` — config comes from
  `window.SYNCOD_EMBEDDED`, printed by the plugin (`includes/Admin/EmbeddedApp.php`).

## Switching the backend

All requests go through the axios client (`src/api/axiosClient.tsx`) and the `useApiRequest` hook. `window.SYNCOD_EMBEDDED.api_mode` picks the transport:

| api_mode | Backend |
|---|---|
| `wp` | Plugin REST API `/wp-json/syncifyer-cod/v1/...` (default in WordPress) |
| `cloud` | Future Syncifyer API (same paths, Bearer token) |
| `mock` | Demo data through an axios adapter (default in `npm run dev`) |

## Translations

All text uses `__( 'Text', 'syncifyer-cod-manager' )` from `src/i18n`. Identifiers are not
minified in the build, so `wp i18n make-pot` can extract strings from `main.js`.
