import type { LabelHTMLAttributes } from "react";
import InfoTooltip from "src/components/InfoTooltip";

interface CustomLabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  text: string;
  text2?: string;
  required?: boolean;
  /** Help text shown in an ⓘ tooltip after the label. */
  tooltip?: string;
  /** Render as <span> (for radio groups, which use a <fieldset>/<legend> or aria-labelledby). */
  asText?: boolean;
  /** No bottom margin (label next to a control, e.g. FormSwitch). */
  inline?: boolean;
  /** Clicking the label changes the control (e.g. a toggle): show the pointer cursor. */
  clickable?: boolean;
}

const labelClasses = "flex items-center text-sm font-normal leading-5 text-content";

const CustomLabel = ({
  text,
  text2,
  required,
  tooltip,
  asText = false,
  inline = false,
  clickable = false,
  children,
  ...props
}: CustomLabelProps) => {
  if (!text?.length) return null;

  const content = (
    <>
      <span>
        {text}
        {required && <span className="text-danger"> *</span>}
        {text2 && <span className="text-xs text-content-muted">{` (${text2})`}</span>}
      </span>
      {tooltip && <InfoTooltip text={tooltip} />}
      {children}
    </>
  );

  const classes = `${labelClasses} ${inline ? "m-0" : "mb-2"} ${
    clickable ? "cursor-pointer select-none" : ""
  }`;

  return asText ? (
    <span id={props.id} className={classes}>
      {content}
    </span>
  ) : (
    <label {...props} className={classes}>
      {content}
    </label>
  );
};

export default CustomLabel;
