import { useField } from "formik";
import type { ChangeEvent, InputHTMLAttributes, KeyboardEvent, ReactNode } from "react";
import CustomLabel from "src/components/CustomLabel";
import HelperText from "src/components/HelperText";
import CommonError from "src/components/form/CommonError";
import { fieldWidthClasses, type FieldWidth } from "src/components/form/fieldWidth";
import { controlHeight, inputClasses } from "src/components/form/inputClasses";

interface FormInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "name"> {
  /** Formik field path, e.g. "fee.amount". */
  name: string;
  label?: string;
  text2?: string;
  /** Help text in an ⓘ tooltip next to the label. */
  tooltip?: string;
  /** Help text shown under the input (use sparingly; prefer tooltip). */
  helperText?: string;
  /** Shown inside the input, before the value (e.g. currency symbol). */
  startAdornment?: ReactNode;
  /** Shown inside the input, after the value (e.g. "%", "hours"). */
  endAdornment?: ReactNode;
  /** Field width. Default: "sm" for numbers, "md" for text. */
  width?: FieldWidth;
  /** Don't print the error under this input (the parent shows one error for a group of inputs). */
  hideError?: boolean;
}

const FormInput = ({
  name,
  label,
  text2,
  tooltip,
  helperText,
  startAdornment,
  endAdornment,
  id,
  type = "text",
  required,
  className,
  width,
  hideError = false,
  ...props
}: FormInputProps) => {
  const widthClass = fieldWidthClasses[width ?? (type === "number" ? "sm" : "md")];
  const [field, meta, helpers] = useField<string | number | null>(name);
  const inputId = id ?? name;
  const hasError = !!(meta?.touched && meta?.error);
  const helpId = helperText ? `${inputId}-help` : undefined;
  const errorId = hasError ? `${inputId}-error` : undefined;

  const onChangeField = (event: ChangeEvent<HTMLInputElement>) => {
    const val = event?.target?.value ?? "";
    helpers.setValue(type === "number" ? (val === "" ? null : Number(val)) : val);
  };

  // Prevent characters used in scientific notation.
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (["e", "E", "+", "-"].includes(e?.key)) e.preventDefault();
  };

  return (
    <div className={`${widthClass} ${className ?? ""}`}>
      {label && (
        <CustomLabel
          text={label}
          text2={text2}
          tooltip={tooltip}
          required={required}
          htmlFor={inputId}
        />
      )}
      <div className="relative">
        {startAdornment && (
          <span className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-2.5 text-sm text-content-muted">
            {startAdornment}
          </span>
        )}
        <input
          {...props}
          id={inputId}
          name={name}
          type={type}
          required={required}
          value={field?.value ?? ""}
          onChange={onChangeField}
          onBlur={field?.onBlur}
          onWheel={(e) => e?.currentTarget?.blur()}
          onKeyDown={type === "number" ? handleKeyDown : undefined}
          aria-invalid={hasError || undefined}
          aria-describedby={[helpId, errorId].filter(Boolean).join(" ") || undefined}
          className={`${inputClasses(hasError)} ${controlHeight} px-2.5 ${startAdornment ? "ps-7" : ""} ${
            endAdornment ? "pe-16" : ""
          }`}
        />
        {endAdornment && (
          <span className="pointer-events-none absolute inset-y-0 end-0 flex items-center pe-2.5 text-sm text-content-muted">
            {endAdornment}
          </span>
        )}
      </div>
      {helperText && <HelperText id={helpId}>{helperText}</HelperText>}
      {hasError && !hideError && <CommonError id={errorId} title={meta?.error ?? ""} />}
    </div>
  );
};

export default FormInput;
