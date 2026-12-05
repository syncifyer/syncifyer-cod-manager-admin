export {};

declare global {
  /**
   * Printed by the plugin with wp_localize_script (plugin/includes/Admin/EmbeddedApp.php).
   * All values are strings (wp_localize_script converts them).
   */
  interface SyncodEmbedded {
    plugin_version: string;
    api_mode: "wp" | "cloud" | "mock";
    rest_url: string;
    nonce: string;
    cloud_api_url: string;
    admin_url: string;
    plugin_url: string;
    menu_slug: string;
    currency_code: string;
    currency_symbol: string;
    locale: string;
  }

  /** wp.i18n, provided by WordPress (script handle "wp-i18n"). */
  interface WpI18n {
    __: (text: string, domain?: string) => string;
    _x: (text: string, context: string, domain?: string) => string;
    _n: (single: string, plural: string, number: number, domain?: string) => string;
    sprintf: (format: string, ...args: Array<string | number>) => string;
    isRTL: () => boolean;
  }

  interface Window {
    SYNCOD_EMBEDDED?: SyncodEmbedded;
    wp?: { i18n?: WpI18n };
  }
}
