/**
 * App config.
 * - Embedded (VITE_IS_EMBEDDED=1): window.SYNCOD_EMBEDDED from the plugin.
 * - Standalone (`npm run dev`): values from .env.development(.local).
 */
export const isEmbedded = import.meta.env.VITE_IS_EMBEDDED === "1";

const standaloneConfig: SyncodEmbedded = {
  plugin_version: "dev",
  api_mode: import.meta.env.VITE_API_MODE === "wp" ? "wp" : "mock",
  rest_url: import.meta.env.VITE_API_URL ?? "",
  nonce: "",
  cloud_api_url: "",
  admin_url: "/wp-admin/",
  plugin_url: "",
  menu_slug: "syncifyer-cod",
  currency_code: "USD",
  currency_symbol: "$",
  locale: "en_US",
};

export const appConfig: SyncodEmbedded = isEmbedded
  ? { ...standaloneConfig, ...window.SYNCOD_EMBEDDED }
  : standaloneConfig;

/** Standalone + real WordPress: authenticate with an application password. */
export const standaloneAuth =
  !isEmbedded && import.meta.env.VITE_WP_APP_USER && import.meta.env.VITE_WP_APP_PASSWORD
    ? {
        username: import.meta.env.VITE_WP_APP_USER,
        password: import.meta.env.VITE_WP_APP_PASSWORD,
      }
    : undefined;

export const ROOT_ELEMENT_ID = "syncod-admin-root";
