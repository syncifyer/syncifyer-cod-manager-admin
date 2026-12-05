import { createPortal } from "react-dom";
import MaterialIcon from "src/components/MaterialIcon";
import PrimaryBtn from "src/components/PrimaryBtn";
import { useSaveBarSlot } from "src/contexts/SaveBarSlotContext";
import { __ } from "src/i18n";

interface SaveBarProps {
  isDirty: boolean;
  saving: boolean;
  onSave: () => void;
  onDiscard: () => void;
}

/**
 * Contextual save bar (like Shopify): appears only when there are unsaved changes and
 * covers the sticky top navigation bar, so it stays visible while scrolling. Content is centered.
 */
const SaveBar = ({ isDirty, saving, onSave, onDiscard }: SaveBarProps) => {
  const { slot } = useSaveBarSlot();
  if (!slot || (!isDirty && !saving)) return null;

  return createPortal(
    <div role="region" aria-label={__("Unsaved changes", "syncifyer-cod-manager")} className="h-full bg-primary">
      <div className="mx-auto flex h-full w-[90%] items-center justify-center gap-6">
        <span className="flex items-center gap-2 text-base font-medium text-white">
          <MaterialIcon name="warning" size={20} />
          {__("Unsaved changes", "syncifyer-cod-manager")}
        </span>
        <div className="flex items-center gap-3">
          <PrimaryBtn color="light" variant="outlined" onClick={onDiscard} disabled={saving} className="h-9">
            {__("Discard", "syncifyer-cod-manager")}
          </PrimaryBtn>
          <PrimaryBtn color="light" onClick={onSave} loading={saving} className="h-9">
            {__("Save", "syncifyer-cod-manager")}
          </PrimaryBtn>
        </div>
      </div>
    </div>,
    slot,
  );
};

export default SaveBar;
