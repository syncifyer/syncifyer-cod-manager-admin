import { useField } from "formik";
import { useState, type KeyboardEvent } from "react";
import Chip from "src/components/Chip";
import CustomLabel from "src/components/CustomLabel";
import HelperText from "src/components/HelperText";
import CommonError from "src/components/form/CommonError";
import { fieldWidthClasses, type FieldWidth } from "src/components/form/fieldWidth";

interface FormTagsInputProps {
  /** Formik field path of a string[] (e.g. "rule.conditions.0.value"). */
  name: string;
  label?: string;
  /** Accessible name when there is no visible label. */
  ariaLabel?: string;
  tooltip?: string;
  placeholder?: string;
  helperText?: string;
  width?: FieldWidth;
}

/** Free-text values as chips (cities, postcodes, coupon codes). Enter or comma adds a value. */
const FormTagsInput = ({ name, label, ariaLabel, tooltip, placeholder, helperText, width = "lg" }: FormTagsInputProps) => {
  const [field, meta, helpers] = useField<string[]>(name);
  const [text, setText] = useState("");
  const tags = Array.isArray(field?.value) ? field.value : [];
  const hasError = !!(meta?.touched && meta?.error);

  const add = (raw: string) => {
    const parts = raw
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean);
    if (!parts.length) return;
    const next = [...tags];
    parts.forEach((part) => {
      if (!next.some((tag) => tag.toLowerCase() === part.toLowerCase())) next.push(part);
    });
    helpers.setValue(next);
    setText("");
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event?.key === "Enter" || event?.key === ",") {
      event.preventDefault();
      add(text);
    } else if (event?.key === "Backspace" && !text && tags.length) {
      helpers.setValue(tags.slice(0, -1));
    }
  };

  return (
    <div className={fieldWidthClasses[width] ?? fieldWidthClasses.lg}>
      {label && <CustomLabel text={label} tooltip={tooltip} htmlFor={name} />}
      <div
        className={`flex min-h-10 w-full flex-wrap items-center gap-1.5 rounded-md border border-solid bg-white px-2 py-1.5 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary ${
          hasError ? "border-danger" : "border-input-border"
        }`}
      >
        {tags.map((tag) => (
          <Chip key={tag} label={tag} onRemove={() => helpers.setValue(tags.filter((item) => item !== tag))} />
        ))}
        <input
          id={name}
          type="text"
          aria-label={label ? undefined : ariaLabel}
          value={text}
          onChange={(event) => setText(event?.target?.value ?? "")}
          onKeyDown={onKeyDown}
          onBlur={() => {
            add(text);
            helpers.setTouched(true);
          }}
          placeholder={tags.length ? "" : placeholder}
          className="min-w-[140px] flex-1 border-0 bg-transparent p-0 text-sm text-content shadow-none outline-none placeholder:text-placeholder focus:shadow-none focus:outline-none focus:ring-0"
        />
      </div>
      {helperText && <HelperText>{helperText}</HelperText>}
      {hasError && <CommonError title={String(meta?.error ?? "")} />}
    </div>
  );
};

export default FormTagsInput;
