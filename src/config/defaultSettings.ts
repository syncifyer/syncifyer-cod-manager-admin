import type { Settings } from "src/types/settings";

/**
 * Default settings: same values as plugin/includes/Settings/Defaults.php.
 * Used as a fallback for any missing value from the API, so screens never read undefined.
 */
export const defaultSettings: Settings = {
  fee: {
    enabled: false,
    type: "fixed",
    amount: 0,
    percent_base: "subtotal",
    min: 0,
    max: 0,
    rounding: "none",
    rounding_step: 0.01,
    taxable: false,
    tax_class: "",
    label: "",
    free_over: 0,
  },
  rules: { enabled: true },
  confirmation: {
    enabled: true,
    send_email: true,
    link_hours: 72,
    after_confirm: "processing",
    reminder_hours: 24,
    auto_cancel_hours: 0,
    skip_returning_min: 0,
    thankyou_notice: "",
  },
  tracking: { enabled: true, return_cost: 0, restock_refused: true },
  advanced: { debug: false, delete_on_remove: false },
};
