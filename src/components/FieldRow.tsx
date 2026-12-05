import type { ReactNode } from "react";

interface FieldRowProps {
  children: ReactNode;
}

/** Related fields side by side (e.g. Minimum / Maximum / Free over), left-aligned and compact. */
const FieldRow = ({ children }: FieldRowProps) => {
  return <div className="flex flex-wrap items-start gap-x-6 gap-y-5">{children}</div>;
};

export default FieldRow;
