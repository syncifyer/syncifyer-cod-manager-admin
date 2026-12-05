# CLAUDE.md

Read and follow **`PROJECT_RULES.md`** before any change (mandatory).

Key points:
- Follow the reference project `../../../frontend-embedded_version_1_1` (private, outside this repo)
  (structure, `useApiRequest` + axios client, contexts, routes, components). Read it first.
  Never read its `.env*` files.
- Arrow-function components only: `const X = () => {}; export default X;`
- Tailwind only (no MUI). Icons: Google Material Symbols via `MaterialIcon` + `materialIcons.json`.
- Forms: formik + yup. Routing: react-router-dom HashRouter.
- All visible text via `__("Text", "syncifyer-cod-manager")` from `src/i18n`.
- No new packages, plugin (PHP) changes or features without approval. No commits unless asked.
