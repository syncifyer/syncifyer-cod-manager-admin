import type { ReactNode } from "react";
import MaterialIcon, { type MaterialIconName } from "src/components/MaterialIcon";
import { __ } from "src/i18n";

interface FormGroupWrapperProps {
  title: string;
  description?: string;
  /** Material Symbols icon shown in the header box. */
  icon?: MaterialIconName;
  helpLink?: string;
  /** Small text at the bottom of the section, separated by a line. */
  note?: ReactNode;
  children: ReactNode;
}

/**
 * Settings section card used on every page:
 * header strip (icon + title + description) → body (fields) → optional note.
 * No overflow clipping, so dropdowns (e.g. FormMultiSelect) can extend past the card.
 */
const FormGroupWrapper = ({
  title,
  description,
  icon,
  helpLink,
  note,
  children,
}: FormGroupWrapperProps) => {
  return (
    <section className="mb-4 rounded-lg border border-solid border-card-border bg-white">
      <header className="flex min-h-[54px] items-center gap-3 rounded-t-lg border-0 border-b border-solid border-card-divider bg-card-header px-4 py-2">
        {icon && (
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-icon-box text-primary">
            <MaterialIcon name={icon} size={20} />
          </span>
        )}
        <div className="min-w-0">
          <h3 className="m-0 p-0 text-[15px] font-semibold leading-5 text-content-heading">{title}</h3>
          {description && (
            <p className="m-0 text-[13px] leading-[18px] text-content-muted">
              {description}
              {helpLink && (
                <>
                  {" "}
                  <a
                    href={helpLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-primary"
                  >
                    {__("Learn more", "syncifyer-cod-manager")}
                  </a>
                </>
              )}
            </p>
          )}
        </div>
      </header>
      <div className="flex flex-col gap-6 p-4">{children}</div>
      {note && (
        <div className="mx-4 border-0 border-t border-solid border-card-divider py-4 text-[13px] leading-5 text-content-muted">
          {note}
        </div>
      )}
    </section>
  );
};

export default FormGroupWrapper;
