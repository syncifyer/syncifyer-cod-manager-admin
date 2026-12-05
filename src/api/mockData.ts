import { defaultSettings } from "src/config/defaultSettings";
import type { Settings } from "src/types/settings";
import type { StoreStatus } from "src/types/status";

/** Dev only. */
export const mockSettings: Settings = structuredClone(defaultSettings);

export const mockStatus: StoreStatus = {
  plugin_version: "1.0.0",
  wordpress_version: "6.8",
  woocommerce_version: "10.2.0",
  php_version: "8.3.0",
  cod: { exists: true, enabled: true, title: "Cash on delivery", settings: "#" },
  hpos_enabled: true,
  checkout_type: "block",
  currency: "USD",
};
