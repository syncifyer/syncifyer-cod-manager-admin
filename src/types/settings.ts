/**
 * Mirrors plugin/includes/Settings/Defaults.php. Keep both in sync.
 * Each feature has ONE on/off switch: its own `enabled` key (no separate "modules" group).
 */

export interface FeeSettings {
  enabled: boolean;
  type: "fixed" | "percent";
  amount: number;
  percent_base: "subtotal" | "subtotal_shipping";
  min: number;
  max: number;
  rounding: "none" | "up" | "nearest";
  rounding_step: number;
  taxable: boolean;
  tax_class: string;
  label: string;
  free_over: number;
}

export interface RulesSettings {
  enabled: boolean;
}

export interface ConfirmationSettings {
  enabled: boolean;
  send_email: boolean;
  link_hours: number;
  after_confirm: "processing" | "on-hold";
  reminder_hours: number;
  auto_cancel_hours: number;
  skip_returning_min: number;
  thankyou_notice: string;
}

export interface TrackingSettings {
  enabled: boolean;
  return_cost: number;
  restock_refused: boolean;
}

export interface AdvancedSettings {
  debug: boolean;
  delete_on_remove: boolean;
}

export interface Settings {
  fee: FeeSettings;
  rules: RulesSettings;
  confirmation: ConfirmationSettings;
  tracking: TrackingSettings;
  advanced: AdvancedSettings;
}

export type SettingsSection = keyof Settings;
