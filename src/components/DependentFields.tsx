import type { ReactNode } from "react";

interface DependentFieldsProps {
  /** Render the children only when the controlling option is on. Hidden fields are not rendered. */
  show: boolean;
  /**
   * What controls these fields, so the guide line starts under it and the fields line up with
   * its label: "switch" (FormSwitch) or "radio" (FormRadioGroup).
   */
  under?: "switch" | "radio";
  children: ReactNode;
}

/**
 * Fields that belong to an option, shown directly UNDER it with an indent and a thin guide line.
 * Never puts dependent fields in another column.
 */
const DependentFields = ({ show, under = "switch", children }: DependentFieldsProps) => {
  if (!show) return null;
  return (
    <div
      className={`-mt-2 flex flex-col gap-5 border-0 border-s-2 border-solid border-card-divider py-1 ${
        under === "switch" ? "ms-5 ps-[32px]" : "ms-[7px] ps-[17px]"
      }`}
    >
      {children}
    </div>
  );
};

export default DependentFields;
