import type { ReactNode } from "react";
import { iconConfig, type AlertType } from "src/config/globalAssets";
import MaterialIcon from "src/components/MaterialIcon";

interface CustomAlertProps {
  type?: AlertType;
  title?: string;
  action?: ReactNode;
  children?: ReactNode;
}

const CustomAlert = ({ type = "info", title, action, children }: CustomAlertProps) => {
  const { icon, textClass, bgClass } = iconConfig[type] ?? iconConfig.info;
  return (
    <div
      role={type === "error" || type === "warning" ? "alert" : "status"}
      className={`flex items-start gap-3 rounded-xl p-4 ${bgClass}`}
    >
      <MaterialIcon name={icon} size={22} classes={textClass} />
      <div className="min-w-0 flex-1 text-sm text-content">
        {title && <div className="font-medium">{title}</div>}
        {children}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
};

export default CustomAlert;
