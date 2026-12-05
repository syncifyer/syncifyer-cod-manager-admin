import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import MaterialIcon from "src/components/MaterialIcon";
import { __ } from "src/i18n";

interface PrimaryHeadingProps {
  title: string;
  description?: string;
  /** "How it works?" link next to the title. */
  helpLink?: string;
  /** Buttons on the right (e.g. "Add rule"). */
  actions?: ReactNode;
  /** Back link above the title (e.g. back to the rules list). */
  back?: { to: string; label: string };
  classes?: string;
}

/** Page title (e.g. "COD Fees") with an optional "How it works?" link. */
const PrimaryHeading = ({ title, description, helpLink, actions, back, classes }: PrimaryHeadingProps) => {
  return (
    <div className={`mb-5 ${classes ?? ""}`}>
      {back && (
        <Link
          to={back.to}
          className="mb-2 inline-flex items-center gap-1 text-sm font-medium text-primary no-underline hover:underline"
        >
          <MaterialIcon name="arrow_back" size={16} />
          {back.label}
        </Link>
      )}
      <div className="flex flex-wrap items-center gap-3.5">
        <h2 className="m-0 p-0 text-[19px] font-bold leading-7 text-content-strong">{title}</h2>
        {helpLink && (
          <a
            href={helpLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary no-underline hover:underline"
          >
            {__("How it works?", "syncifyer-cod-manager")}
            <MaterialIcon name="description" size={16} />
          </a>
        )}
        {actions && <div className="ms-auto flex items-center gap-2">{actions}</div>}
      </div>
      {description && <p className="m-0 mt-1 text-[13px] text-content-muted">{description}</p>}
    </div>
  );
};

export default PrimaryHeading;
