import MaterialIcon from "src/components/MaterialIcon";
import { __, sprintf } from "src/i18n";

interface ChipProps {
  label: string;
  onRemove?: () => void;
  disabled?: boolean;
}

/** Selected value with a remove (×) button, like the reference's "Select Category" chips. */
const Chip = ({ label, onRemove, disabled }: ChipProps) => {
  return (
    <span className="inline-flex max-w-full items-center gap-1 rounded bg-chip px-2 py-0.5 text-[13px] leading-5 text-content">
      <span className="truncate">{label}</span>
      {onRemove && !disabled && (
        <button
          type="button"
          onClick={onRemove}
          // translators: %s: selected value, e.g. a city name.
          aria-label={sprintf(__("Remove %s", "syncifyer-cod-manager"), label)}
          className="flex cursor-pointer items-center rounded-full border-0 bg-transparent p-0 text-content-muted hover:text-content focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <MaterialIcon name="close" size={14} />
        </button>
      )}
    </span>
  );
};

export default Chip;
