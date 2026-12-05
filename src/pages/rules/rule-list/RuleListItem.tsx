import { FormSwitch, IconButton } from "src/components";
import { __, _n, sprintf } from "src/i18n";
import type { Rule } from "src/types/rules";

interface RuleListItemProps {
  rule: Rule;
  index: number;
  isFirst: boolean;
  isLast: boolean;
  /** Edit/duplicate open other pages: blocked while the list has unsaved changes. */
  navigationBlocked: boolean;
  onMove: (direction: -1 | 1) => void;
  onEdit: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
}

/** One row of the rules list: order buttons, on/off toggle with name + summary, actions. */
const RuleListItem = ({
  rule,
  index,
  isFirst,
  isLast,
  navigationBlocked,
  onMove,
  onEdit,
  onDuplicate,
  onDelete,
}: RuleListItemProps) => {
  const count = rule?.conditions?.length ?? 0;
  const mode =
    rule?.mode === "allow_only"
      ? __("Allow COD only when…", "syncifyer-cod-manager")
      : __("Hide COD when…", "syncifyer-cod-manager");
  // translators: 1: rule mode, e.g. "Hide COD when…", 2: number of conditions.
  const summary = sprintf(
    _n("%1$s · %2$d condition", "%1$s · %2$d conditions", count, "syncifyer-cod-manager"),
    mode,
    count,
  );
  const blockedTitle = __("Save or discard your changes first.", "syncifyer-cod-manager");

  return (
    <li className="m-0 flex items-center gap-3 border-0 border-b border-solid border-card-divider py-3 last:border-b-0">
      <div className="flex flex-col">
        <IconButton
          icon="arrow_upward"
          label={__("Move up", "syncifyer-cod-manager")}
          disabled={isFirst}
          onClick={() => onMove(-1)}
          className="h-6 w-6"
        />
        <IconButton
          icon="arrow_downward"
          label={__("Move down", "syncifyer-cod-manager")}
          disabled={isLast}
          onClick={() => onMove(1)}
          className="h-6 w-6"
        />
      </div>
      <div className="min-w-0 flex-1">
        <FormSwitch name={`rules.${index}.enabled`} label={rule?.name ?? ""} helperText={summary} />
      </div>
      <div className="flex items-center gap-1">
        <IconButton
          icon="edit"
          label={navigationBlocked ? blockedTitle : __("Edit rule", "syncifyer-cod-manager")}
          disabled={navigationBlocked}
          onClick={onEdit}
        />
        <IconButton icon="content_copy" label={__("Duplicate rule", "syncifyer-cod-manager")} onClick={onDuplicate} />
        <IconButton icon="delete" tone="danger" label={__("Delete rule", "syncifyer-cod-manager")} onClick={onDelete} />
      </div>
    </li>
  );
};

export default RuleListItem;
