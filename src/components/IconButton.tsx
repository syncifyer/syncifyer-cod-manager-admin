import type { ButtonHTMLAttributes } from "react";
import MaterialIcon, { type MaterialIconName } from "src/components/MaterialIcon";

interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  icon: MaterialIconName;
  /** Accessible name, also shown as a native tooltip. */
  label: string;
  tone?: "default" | "danger";
}

/** Small square button with only an icon (edit, delete, move up…). */
const IconButton = ({ icon, label, tone = "default", type = "button", className, ...props }: IconButtonProps) => {
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border-0 bg-transparent p-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-40 ${
        tone === "danger"
          ? "text-danger hover:bg-danger-soft"
          : "text-content-muted hover:bg-primary-soft hover:text-primary"
      } ${className ?? ""}`}
      {...props}
    >
      <MaterialIcon name={icon} size={18} />
    </button>
  );
};

export default IconButton;
