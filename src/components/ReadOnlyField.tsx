import type { ReactNode } from "react";
import CustomLabel from "src/components/CustomLabel";

interface ReadOnlyFieldProps {
  label: string;
  value?: ReactNode;
  tooltip?: string;
  /** Show the value as a link. */
  href?: string;
}

/** Label + value that can't be edited (e.g. "Your Primary Domain"). */
const ReadOnlyField = ({ label, value, tooltip, href }: ReadOnlyFieldProps) => {
  const display = value ?? "—";
  return (
    <div>
      <CustomLabel text={label} tooltip={tooltip} asText />
      <div className="text-sm font-semibold text-content-value">
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="break-all text-primary no-underline hover:underline"
          >
            {display}
          </a>
        ) : (
          display
        )}
      </div>
    </div>
  );
};

export default ReadOnlyField;
