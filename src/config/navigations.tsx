import { __ } from "src/i18n";
import type { MaterialIconName } from "src/components/MaterialIcon";

export interface MenuItem {
  name: string;
  href: string;
  icon: MaterialIconName;
}

export const useNavigationMenu = (): MenuItem[] => [
  { name: __("Dashboard", "syncifyer-cod-manager"), href: "/dashboard", icon: "dashboard" },
  { name: __("COD Fees", "syncifyer-cod-manager"), href: "/cod-fees", icon: "payments" },
  { name: __("Rules", "syncifyer-cod-manager"), href: "/rules", icon: "rule" },
  {
    name: __("Order Confirmation", "syncifyer-cod-manager"),
    href: "/order-confirmation",
    icon: "task_alt",
  },
  { name: __("Settings", "syncifyer-cod-manager"), href: "/settings", icon: "settings" },
];
