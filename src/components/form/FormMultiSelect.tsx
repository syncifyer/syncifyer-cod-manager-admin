import { useField } from "formik";
import { useCallback, useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import Chip from "src/components/Chip";
import CircularProgress from "src/components/CircularProgress";
import CustomLabel from "src/components/CustomLabel";
import MaterialIcon from "src/components/MaterialIcon";
import CommonError from "src/components/form/CommonError";
import { fieldWidthClasses, type FieldWidth } from "src/components/form/fieldWidth";
import { ApiEndpoints } from "src/config/apiEndpoints";
import { useApiRequest } from "src/hooks/useApiRequest";
import { __ } from "src/i18n";
import type { LookupOption, LookupResponse } from "src/types/rules";

interface FormMultiSelectProps {
  /** Formik field path of a string[]. */
  name: string;
  label?: string;
  /** Accessible name when there is no visible label. */
  ariaLabel?: string;
  tooltip?: string;
  placeholder?: string;
  /** Fixed options. */
  options?: LookupOption[];
  /** Load options from /lookups/{lookup}. */
  lookup?: string;
  /** Search on the server while typing (large lists: products, categories, states). */
  searchable?: boolean;
  width?: FieldWidth;
}

const SEARCH_DELAY_MS = 300;

/**
 * Select several values with search; selected values are chips (like the reference's
 * "Select Category"). Keyboard: ↑ ↓ to move, Enter to pick, Backspace removes the last chip,
 * Escape closes the list.
 */
const FormMultiSelect = ({
  name,
  label,
  ariaLabel,
  tooltip,
  placeholder,
  options,
  lookup,
  searchable = false,
  width = "lg",
}: FormMultiSelectProps) => {
  const [field, meta, helpers] = useField<string[]>(name);
  const selected = useMemo(() => (Array.isArray(field?.value) ? field.value.map(String) : []), [field?.value]);
  const listId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState<LookupOption[]>(options ?? []);
  const [labels, setLabels] = useState<Record<string, string>>({});
  const hasError = !!(meta?.touched && meta?.error);

  const remember = useCallback((items: LookupOption[] | undefined) => {
    if (!items?.length) return;
    setLabels((prev) => {
      const next = { ...prev };
      items.forEach((item) => {
        if (item?.value !== undefined) next[String(item.value)] = item?.label ?? String(item.value);
      });
      return next;
    });
  }, []);

  const { loading, refetch } = useApiRequest<LookupResponse>({
    url: lookup ? ApiEndpoints.lookups(lookup) : undefined,
    method: "GET",
    skip: true,
  });

  // Fixed options.
  useEffect(() => {
    if (options) {
      setLoaded(options);
      remember(options);
    }
  }, [options, remember]);

  // Labels for values saved earlier (e.g. product IDs).
  useEffect(() => {
    if (!lookup) return;
    const missing = selected.filter((value) => labels[value] === undefined);
    if (!missing.length) return;
    void refetch({ params: { include: missing.join(",") } }).then((res) => remember(res?.items));
    // Only when the selected values change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lookup, selected.join(",")]);

  // Load options when opened / while searching.
  useEffect(() => {
    if (!lookup || !open) return;
    const timer = window.setTimeout(
      () => {
        void refetch({ params: searchable && text ? { search: text } : {} }).then((res) => {
          setLoaded(res?.items ?? []);
          remember(res?.items);
        });
      },
      searchable ? SEARCH_DELAY_MS : 0,
    );
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lookup, open, searchable ? text : ""]);

  // Close when clicking outside.
  useEffect(() => {
    if (!open) return;
    const onDown = (event: MouseEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const visible = useMemo(() => {
    const needle = text.trim().toLowerCase();
    return (loaded ?? []).filter(
      (item) => !selected.includes(String(item?.value)) && (!needle || (item?.label ?? "").toLowerCase().includes(needle)),
    );
  }, [loaded, selected, text]);

  const pick = (option: LookupOption | undefined) => {
    if (!option) return;
    helpers.setValue([...selected, String(option.value)]);
    setText("");
    setActive(0);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event?.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setActive((index) => Math.min(index + 1, Math.max(visible.length - 1, 0)));
    } else if (event?.key === "ArrowUp") {
      event.preventDefault();
      setActive((index) => Math.max(index - 1, 0));
    } else if (event?.key === "Enter") {
      event.preventDefault();
      if (open) pick(visible[active]);
    } else if (event?.key === "Escape") {
      setOpen(false);
    } else if (event?.key === "Backspace" && !text && selected.length) {
      helpers.setValue(selected.slice(0, -1));
    }
  };

  return (
    <div ref={wrapperRef} className={`relative ${fieldWidthClasses[width] ?? fieldWidthClasses.lg}`}>
      {label && <CustomLabel text={label} tooltip={tooltip} htmlFor={name} />}
      <div
        onClick={() => setOpen(true)}
        className={`relative flex min-h-10 w-full cursor-text flex-wrap items-center gap-1.5 rounded-md border border-solid bg-white py-1.5 pe-8 ps-2 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary ${
          hasError ? "border-danger" : "border-input-border"
        }`}
      >
        {selected.map((value) => (
          <Chip
            key={value}
            label={labels[value] ?? value}
            onRemove={() => helpers.setValue(selected.filter((item) => item !== value))}
          />
        ))}
        <input
          id={name}
          type="text"
          aria-label={label ? undefined : ariaLabel}
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          value={text}
          onChange={(event) => {
            setText(event?.target?.value ?? "");
            setOpen(true);
            setActive(0);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
          onBlur={() => helpers.setTouched(true)}
          placeholder={selected.length ? "" : (placeholder ?? __("Search and select…", "syncifyer-cod-manager"))}
          className="min-w-[140px] flex-1 border-0 bg-transparent p-0 text-sm text-content shadow-none outline-none placeholder:text-placeholder focus:shadow-none focus:outline-none focus:ring-0"
        />
        <span className="pointer-events-none absolute end-2.5 top-1/2 flex -translate-y-1/2 text-content-muted">
          {loading ? <CircularProgress size={14} /> : <MaterialIcon name="expand_more" size={18} />}
        </span>
      </div>
      {open && (
        <ul
          id={listId}
          role="listbox"
          className="absolute z-20 m-0 mt-1 max-h-60 w-full list-none overflow-auto rounded-md border border-solid border-input-border bg-white p-1 shadow-tooltip"
        >
          {visible.length === 0 ? (
            <li className="m-0 px-3 py-2 text-sm text-content-muted">
              {loading
                ? __("Loading…", "syncifyer-cod-manager")
                : searchable && !text
                  ? __("Type to search.", "syncifyer-cod-manager")
                  : __("No matches found.", "syncifyer-cod-manager")}
            </li>
          ) : (
            visible.map((option, index) => (
              <li
                key={option.value}
                role="option"
                aria-selected={index === active}
                onMouseDown={(event) => {
                  event.preventDefault();
                  pick(option);
                }}
                onMouseEnter={() => setActive(index)}
                className={`m-0 cursor-pointer rounded px-3 py-2 text-sm ${
                  index === active ? "bg-primary-soft text-primary" : "text-content"
                }`}
              >
                {option.label}
              </li>
            ))
          )}
        </ul>
      )}
      {hasError && <CommonError title={String(meta?.error ?? "")} />}
    </div>
  );
};

export default FormMultiSelect;
