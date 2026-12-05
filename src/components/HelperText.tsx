import type { ReactNode } from "react";

interface HelperTextProps {
  id?: string;
  classes?: string;
  children: ReactNode;
}

const HelperText = ({ id, classes, children }: HelperTextProps) => {
  return (
    <p id={id} className={`m-0 mt-1 text-xs text-content-muted ${classes ?? ""}`}>
      {children}
    </p>
  );
};

export default HelperText;
