import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import CircularProgress from "src/components/CircularProgress";

type BtnVariant = "contained" | "outlined" | "text";
/** "light" = for dark backgrounds (e.g. the save bar on the navigation bar). */
type BtnColor = "primary" | "error" | "light";

interface PrimaryBtnProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: BtnVariant;
  color?: BtnColor;
  loading?: boolean;
  startIcon?: ReactNode;
}

const variantClasses: Record<BtnColor, Record<BtnVariant, string>> = {
  light: {
    contained: "bg-white border-white text-primary hover:bg-primary-soft",
    outlined: "bg-transparent border-white text-white hover:bg-primary-active",
    text: "bg-transparent border-transparent text-white hover:bg-primary-active",
  },
  primary: {
    contained: "bg-primary border-primary text-white hover:bg-primary-dark",
    outlined: "bg-white border-primary text-primary hover:bg-primary-soft",
    text: "bg-transparent border-transparent text-primary hover:bg-primary-soft",
  },
  error: {
    contained: "bg-danger border-danger text-white hover:bg-danger-dark",
    outlined: "bg-white border-danger text-danger hover:bg-danger-soft",
    text: "bg-transparent border-transparent text-danger hover:bg-danger-soft",
  },
};

/** Tailwind version of the reference project's MuiPrimaryBtn. */
const PrimaryBtn = forwardRef<HTMLButtonElement, PrimaryBtnProps>(
  (
    {
      children,
      variant = "contained",
      color = "primary",
      loading = false,
      startIcon,
      disabled,
      type = "button",
      className,
      ...props
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        className={`inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-solid px-5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-60 ${variantClasses[color]?.[variant] ?? variantClasses.primary.contained} ${className ?? ""}`}
        {...props}
      >
        {loading ? <CircularProgress size={16} /> : startIcon}
        {children}
      </button>
    );
  },
);

PrimaryBtn.displayName = "PrimaryBtn";

export default PrimaryBtn;
