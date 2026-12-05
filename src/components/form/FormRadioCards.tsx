import { useField } from "formik";
import { useId } from "react";
import CustomLabel from "src/components/CustomLabel";
import CommonError from "src/components/form/CommonError";
import RadioMark from "src/components/form/RadioMark";
import type { RadioOption, RadioValue } from "src/components/form/radioTypes";

interface FormRadioCardsProps {
  /** Formik field path, e.g. "fee.type". */
  name: string;
  label?: string;
  tooltip?: string;
  options: RadioOption[];
  columns?: 1 | 2;
  disabled?: boolean;
}

/** Radio options shown as cards with a title and a description (e.g. "Choose Product ID Format"). */
const FormRadioCards = ({
  name,
  label,
  tooltip,
  options,
  columns = 2,
  disabled,
}: FormRadioCardsProps) => {
  const [field, meta, helpers] = useField<RadioValue>(name);
  const labelId = useId();
  const hasError = !!(meta?.touched && meta?.error);

  return (
    <div>
      {label && <CustomLabel text={label} tooltip={tooltip} id={labelId} asText />}
      <div
        role="radiogroup"
        aria-labelledby={label ? labelId : undefined}
        className={`grid gap-[7px] ${columns === 2 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"}`}
      >
        {(options ?? []).map((option) => {
          const checked = field?.value === option.value;
          const isDisabled = disabled || option.disabled;
          return (
            <label
              key={String(option.value)}
              className={`flex items-start gap-2.5 rounded-md border border-solid px-3 py-3 transition-colors ${
                isDisabled
                  ? "cursor-not-allowed border-input-border bg-input-disabled"
                  : checked
                    ? "cursor-pointer border-primary bg-primary-light"
                    : "cursor-pointer border-input-border bg-white hover:border-primary"
              }`}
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
              <span className="mt-[2px] flex rounded-full peer-focus-visible:ring-2 peer-focus-visible:ring-primary peer-focus-visible:ring-offset-1">
                <RadioMark checked={checked} disabled={isDisabled} />
              </span>
              <span className="min-w-0">
                <span
                  className={`block text-sm font-normal leading-5 ${
                    isDisabled ? "text-content-muted" : checked ? "text-primary" : "text-content-strong"
                  }`}
                >
                  {option.label}
                </span>
                {option.description && (
                  <span className="mt-1 block text-xs leading-[18px] text-content-muted">
                    {option.description}
                  </span>
                )}
              </span>
            </label>
          );
        })}
      </div>
      {hasError && <CommonError title={meta?.error ?? ""} />}
    </div>
  );
};

export default FormRadioCards;
