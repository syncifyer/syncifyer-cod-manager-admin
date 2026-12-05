import { useField } from "formik";
import { useId } from "react";
import CustomLabel from "src/components/CustomLabel";
import CommonError from "src/components/form/CommonError";
import RadioMark from "src/components/form/RadioMark";
import type { RadioOption, RadioValue } from "src/components/form/radioTypes";

interface FormRadioGroupProps {
  /** Formik field path, e.g. "fee.type". Boolean, number and string values are supported. */
  name: string;
  label?: string;
  tooltip?: string;
  options: RadioOption[];
  disabled?: boolean;
}

/** Inline radio buttons (e.g. "Yes / No"); the selected option is shown in the primary colour. */
const FormRadioGroup = ({ name, label, tooltip, options, disabled }: FormRadioGroupProps) => {
  const [field, meta, helpers] = useField<RadioValue>(name);
  const labelId = useId();
  const hasError = !!(meta?.touched && meta?.error);

  return (
    <div>
      {label && <CustomLabel text={label} tooltip={tooltip} id={labelId} asText />}
      <div
        role="radiogroup"
        aria-labelledby={label ? labelId : undefined}
        className="flex flex-wrap gap-x-[38px] gap-y-2"
      >
        {(options ?? []).map((option) => {
          const checked = field?.value === option.value;
          const isDisabled = disabled || option.disabled;
          return (
            <label
              key={String(option.value)}
              className={`flex items-center gap-2 text-sm leading-5 ${
                isDisabled ? "cursor-not-allowed text-content-muted" : "cursor-pointer"
              } ${!isDisabled && checked ? "text-primary" : ""} ${!isDisabled && !checked ? "text-content-strong" : ""}`}
            >
              <input
                type="radio"
                name={name}
                checked={checked}
                disabled={isDisabled}
                onChange={() => helpers.setValue(option.value)}
                onBlur={() => helpers.setTouched(true)}
                className="peer sr-only"
              />
              <span className="flex rounded-full peer-focus-visible:ring-2 peer-focus-visible:ring-primary peer-focus-visible:ring-offset-1">
                <RadioMark checked={checked} disabled={isDisabled} />
              </span>
              {option.label}
            </label>
          );
        })}
      </div>
      {hasError && <CommonError title={meta?.error ?? ""} />}
    </div>
  );
};

export default FormRadioGroup;
