/** Width of a form field, so inputs match their content instead of stretching across the page. */
export type FieldWidth = "sm" | "md" | "lg" | "full";

export const fieldWidthClasses: Record<FieldWidth, string> = {
  sm: "w-full max-w-[240px]",
  md: "w-full max-w-[420px]",
  lg: "w-full max-w-[720px]",
  full: "w-full",
};
