import { useField } from "formik";
import type { TextareaHTMLAttributes } from "react";
import CustomLabel from "src/components/CustomLabel";
import HelperText from "src/components/HelperText";
import CommonError from "src/components/form/CommonError";
import { fieldWidthClasses, type FieldWidth } from "src/components/form/fieldWidth";
import { inputClasses } from "src/components/form/inputClasses";

interface FormTextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "name"> {
  /** Formik field path, e.g. "confirmation.thankyou_notice". */
  name: string;
  label?: string;
  tooltip?: string;
  helperText?: string;
  width?: FieldWidth;
}

const FormTextarea = ({
  name,
  label,
  tooltip,
  helperText,
  rows = 4,
  width = "lg",
  ...props
}: FormTextareaProps) => {
  const [field, meta] = useField<string>(name);
  const hasError = !!(meta?.touched && meta?.error);
  const helpId = helperText ? `${name}-help` : undefined;

  return (
    <div className={fieldWidthClasses[width] ?? fieldWidthClasses.lg}>
      {label && <CustomLabel text={label} tooltip={tooltip} htmlFor={name} />}
      <textarea
        {...props}
        {...field}
        id={name}
        rows={rows}
        value={field?.value ?? ""}
        aria-invalid={hasError || undefined}
        aria-describedby={helpId}
        className={`${inputClasses(hasError)} px-2.5 py-2 leading-5`}
      />
      {helperText && <HelperText id={helpId}>{helperText}</HelperText>}
      {hasError && <CommonError title={meta?.error ?? ""} />}
    </div>
  );
};

export default FormTextarea;
