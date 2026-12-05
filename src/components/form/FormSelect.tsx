import { useField } from "formik";
import CustomLabel from "src/components/CustomLabel";
import HelperText from "src/components/HelperText";
import MaterialIcon from "src/components/MaterialIcon";
import CommonError from "src/components/form/CommonError";
import { fieldWidthClasses, type FieldWidth } from "src/components/form/fieldWidth";
import { controlHeight, inputClasses } from "src/components/form/inputClasses";

export interface SelectOption {
  label: string;
  value: string;
  /** Options with the same group are shown under one heading. */
  group?: string;
}

interface FormSelectProps {
  /** Formik field path, e.g. "fee.type". */
  name: string;
  label?: string;
  tooltip?: string;
  options: SelectOption[];
  helperText?: string;
  disabled?: boolean;
  classes?: string;
  width?: FieldWidth;
  /** Accessible name when there is no visible label. */
  ariaLabel?: string;
  /** Called instead of the default formik change (e.g. to reset dependent fields). */
  onValueChange?: (value: string) => void;
}

/** Keep option order; consecutive options of the same group form one <optgroup>. */
const groupOptions = (options: SelectOption[]): Array<[string, SelectOption[]]> => {
  const groups: Array<[string, SelectOption[]]> = [];
  options.forEach((option) => {
    const group = option?.group ?? "";
    const last = groups[groups.length - 1];
    if (last && last[0] === group) last[1].push(option);
    else groups.push([group, [option]]);
  });
  return groups;
};

const FormSelect = ({
  name,
  label,
  tooltip,
  options,
  helperText,
  disabled,
  classes,
  width = "md",
  ariaLabel,
  onValueChange,
}: FormSelectProps) => {
  const [field, meta] = useField<string>(name);
  const hasError = !!(meta?.touched && meta?.error);
  const helpId = helperText ? `${name}-help` : undefined;

  return (
    <div className={`${fieldWidthClasses[width] ?? fieldWidthClasses.md} ${classes ?? ""}`}>
      {label && <CustomLabel text={label} tooltip={tooltip} htmlFor={name} />}
      <div className="relative">
        <select
          {...field}
          value={field?.value ?? ""}
          onChange={(event) => (onValueChange ? onValueChange(event?.target?.value ?? "") : field?.onChange?.(event))}
          id={name}
          aria-label={label ? undefined : ariaLabel}
          disabled={disabled}
          aria-invalid={hasError || undefined}
          aria-describedby={helpId}
          className={`${inputClasses(hasError)} ${controlHeight} cursor-pointer appearance-none bg-none py-0 pe-8 ps-2.5`}
        >
          {groupOptions(options ?? []).map(([group, items]) =>
            group ? (
              <optgroup key={group} label={group}>
                {items.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </optgroup>
            ) : (
              items.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))
            ),
          )}
        </select>
        <span className="pointer-events-none absolute inset-y-0 end-0 flex items-center pe-2.5 text-content-muted">
          <MaterialIcon name="expand_more" size={18} />
        </span>
      </div>
      {helperText && <HelperText id={helpId}>{helperText}</HelperText>}
      {hasError && <CommonError title={meta?.error ?? ""} />}
    </div>
  );
};

export default FormSelect;
