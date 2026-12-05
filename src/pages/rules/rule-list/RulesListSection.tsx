import { useFormikContext } from "formik";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ConfirmDialog, CustomAlert, FormGroupWrapper } from "src/components";
import { __, sprintf } from "src/i18n";
import type { RulesListFormValues } from "src/pages/rules/rule-form/ruleFormTypes";
import RuleListItem from "src/pages/rules/rule-list/RuleListItem";
import { newRuleId } from "src/utils/ruleUtils";

/** The ordered rules list. Hidden while "Enable COD rules" is off. */
const RulesListSection = () => {
  const { values, dirty, setFieldValue } = useFormikContext<RulesListFormValues>();
  const navigate = useNavigate();
  const [deleteIndex, setDeleteIndex] = useState<number | null>(null);
  const rules = values?.rules ?? [];

  if (!values?.enabled) return null;

  const setRules = (next: typeof rules) => void setFieldValue("rules", next);

  const move = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= rules.length) return;
    const next = [...rules];
    [next[index], next[target]] = [next[target], next[index]];
    setRules(next);
  };

  const duplicate = (index: number) => {
    const source = rules[index];
    if (!source) return;
    // translators: %s: name of the rule that is copied.
    const copy = { ...structuredClone(source), id: newRuleId(), name: sprintf(__("Copy of %s", "syncifyer-cod-manager"), source.name ?? "") };
    setRules([...rules.slice(0, index + 1), copy, ...rules.slice(index + 1)]);
  };

  const toDelete = deleteIndex !== null ? rules[deleteIndex] : undefined;

  return (
    <FormGroupWrapper
      icon="tune"
      title={__("Your rules", "syncifyer-cod-manager")}
      description={__(
        "Checked from top to bottom. The first rule that hides Cash on delivery decides the message.",
        "syncifyer-cod-manager",
      )}
    >
      {rules.length === 0 ? (
        <CustomAlert type="info" title={__("No rules yet", "syncifyer-cod-manager")}>
          {__(
            "Example: hide Cash on delivery for orders above $300. Click “Add rule” to create one.",
            "syncifyer-cod-manager",
          )}
        </CustomAlert>
      ) : (
        <ul className="m-0 list-none p-0">
          {rules.map((rule, index) => (
            <RuleListItem
              key={rule?.id || index}
              rule={rule}
              index={index}
              isFirst={index === 0}
              isLast={index === rules.length - 1}
              navigationBlocked={dirty}
              onMove={(direction) => move(index, direction)}
              onEdit={() => navigate(`/rules/edit/${encodeURIComponent(rule?.id ?? "")}`)}
              onDuplicate={() => duplicate(index)}
              onDelete={() => setDeleteIndex(index)}
            />
          ))}
        </ul>
      )}

      <ConfirmDialog
        open={deleteIndex !== null}
        danger
        // translators: %s: rule name.
        title={sprintf(__("Delete “%s”?", "syncifyer-cod-manager"), toDelete?.name ?? "")}
        message={__("The rule is removed when you save. You can still discard before saving.", "syncifyer-cod-manager")}
        confirmText={__("Delete", "syncifyer-cod-manager")}
        onClose={() => setDeleteIndex(null)}
        onConfirm={() => {
          if (deleteIndex !== null) setRules(rules.filter((_, position) => position !== deleteIndex));
          setDeleteIndex(null);
        }}
      />
    </FormGroupWrapper>
  );
};

export default RulesListSection;
