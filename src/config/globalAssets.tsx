import type { MaterialIconName } from "src/components/MaterialIcon";

export type AlertType = "warning" | "error" | "info" | "success";

/** Icon + colours per message type (same idea as the reference's iconConfig). */
export const iconConfig: Record<
  AlertType,
  { icon: MaterialIconName; textClass: string; bgClass: string }
> = {
  warning: { icon: "warning", textClass: "text-warning", bgClass: "bg-warning-soft" },
  error: { icon: "error", textClass: "text-danger", bgClass: "bg-danger-soft" },
  info: { icon: "info", textClass: "text-info", bgClass: "bg-info-soft" },
  success: { icon: "task_alt", textClass: "text-success", bgClass: "bg-success-soft" },
};

/** Syncifyer logo (S mark, 66×56 for 2× screens). The library build inlines it into main.js. */
export { default as syncifyerLogo } from "src/assets/images/syncifyer-logo.png";
