/** Response of GET /status (plugin/includes/Rest/StatusController.php). */
export interface StoreStatus {
  plugin_version: string;
  wordpress_version: string;
  woocommerce_version: string | null;
  php_version: string;
  cod: {
    exists: boolean;
    enabled: boolean;
    title: string | null;
    settings: string | null;
  };
  hpos_enabled: boolean;
  checkout_type: "block" | "classic";
  currency: string;
}
