/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** "1" inside wp-admin (production build), "0" for standalone `npm run dev`. */
  readonly VITE_IS_EMBEDDED: string;
  /** Standalone only: "mock" or "wp". */
  readonly VITE_API_MODE?: string;
  /** Standalone only: plugin REST API URL of a real WordPress site. */
  readonly VITE_API_URL?: string;
  /** Standalone only: WordPress application password credentials (.env.development.local). */
  readonly VITE_WP_APP_USER?: string;
  readonly VITE_WP_APP_PASSWORD?: string;
  readonly VITE_REMOVE_CONSOLE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
