import type { ReactNode } from "react";

export type ChipType = "success" | "error" | "warning" | "info" | "default";

interface CustomChipProps {
  type?: ChipType;
  children: ReactNode;
}

const chipClasses: Record<ChipType, string> = {
  success: "border-success bg-success-soft text-success",
  error: "border-danger bg-danger-soft text-danger",
  warning: "border-warning bg-warning-soft text-content",
  info: "border-primary bg-primary text-white",
  default: "border-border bg-surface-disabled text-content-muted",
};

/** Tailwind version of the reference's MUI Chip with gsf-success / gsf-error / … classes. */
const CustomChip = ({ type = "default", children }: CustomChipProps) => {
  return (
    <span
      className={`inline-flex items-center rounded border border-solid px-2 py-0.5 text-xs font-medium ${chipClasses[type] ?? chipClasses.default}`}
    >
      {children}
    </span>
  );
};

export default CustomChip;
