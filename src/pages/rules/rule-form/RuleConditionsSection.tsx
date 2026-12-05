import { getIn, useFormikContext } from "formik";
import { FormGroupWrapper, FormRadioCards, PrimaryBtn } from "src/components";
import MaterialIcon from "src/components/MaterialIcon";
import CommonError from "src/components/form/CommonError";
import { __ } from "src/i18n";
import ConditionRow from "src/pages/rules/rule-form/ConditionRow";
import type { RuleFormValues } from "src/pages/rules/rule-form/ruleFormTypes";
import type { ConditionDefinition } from "src/types/rules";
import { newCondition } from "src/utils/ruleUtils";

interface RuleConditionsSectionProps {
  definitions: ConditionDefinition[];
  weightUnit: string;
}

const RuleConditionsSection = ({ definitions, weightUnit }: RuleConditionsSectionProps) => {
  const { values, errors, touched, submitCount, setFieldValue } = useFormikContext<RuleFormValues>();
  const conditions = values?.rule?.conditions ?? [];
  const listError = getIn(errors, "rule.conditions");
  const showListError = typeof listError === "string" && (submitCount > 0 || !!getIn(touched, "rule.conditions"));

  return (
    <FormGroupWrapper
      icon="rule"
      title={__("When should this rule apply?", "syncifyer-cod-manager")}
      description={__("Choose what the rule does and when.", "syncifyer-cod-manager")}
    >
      <FormRadioCards
        name="rule.mode"
        options={[
          {
            value: "disable",
            label: __("Hide COD when…", "syncifyer-cod-manager"),
            description: __(
              "Cash on delivery is hidden when ALL conditions below match.",
              "syncifyer-cod-manager",
            ),
          },
          {
            value: "allow_only",
            label: __("Allow COD only when…", "syncifyer-cod-manager"),
            description: __(
              "Cash on delivery is shown only when ALL conditions below match; otherwise it is hidden.",
              "syncifyer-cod-manager",
            ),
          },
        ]}
      />

      <div className="flex flex-col gap-2">
        <span className="text-sm text-content">
          {__("Conditions (all must match)", "syncifyer-cod-manager")}
        </span>
        {conditions.map((condition, index) => (
          <ConditionRow
            key={`${index}-${condition?.type}`}
            index={index}
            definitions={definitions}
            weightUnit={weightUnit}
            canRemove={conditions.length > 1}
            onRemove={() =>
              void setFieldValue(
                "rule.conditions",
                conditions.filter((_, position) => position !== index),
              )
            }
          />
        ))}
        {showListError && <CommonError title={listError} />}
        <div>
          <PrimaryBtn
            variant="outlined"
            startIcon={<MaterialIcon name="add" size={18} />}
            onClick={() => void setFieldValue("rule.conditions", [...conditions, newCondition(definitions?.[0])])}
          >
            {__("Add condition", "syncifyer-cod-manager")}
          </PrimaryBtn>
        </div>
      </div>
    </FormGroupWrapper>
  );
};

export default RuleConditionsSection;
