import { getIn, useFormikContext } from "formik";
import { FormInput, FormMultiSelect, FormSelect, FormTagsInput, IconButton } from "src/components";
import CommonError from "src/components/form/CommonError";
import { appConfig } from "src/config/appConfig";
import { __ } from "src/i18n";
import type { RuleFormValues } from "src/pages/rules/rule-form/ruleFormTypes";
import type { ConditionDefinition } from "src/types/rules";
import { conditionInput, emptyValue, newCondition } from "src/utils/ruleUtils";

interface ConditionRowProps {
  index: number;
  definitions: ConditionDefinition[];
  weightUnit: string;
  canRemove: boolean;
  onRemove: () => void;
}

/** One condition: [what] [operator] [value] [delete]. The value input depends on the condition. */
const ConditionRow = ({ index, definitions, weightUnit, canRemove, onRemove }: ConditionRowProps) => {
  const { values, errors, touched, submitCount, setFieldValue } = useFormikContext<RuleFormValues>();
  const base = `rule.conditions.${index}`;
  const condition = values?.rule?.conditions?.[index];
  const definition = definitions?.find((item) => item?.type === condition?.type);
  const input = conditionInput(definition, condition?.operator ?? "");
  // A range has one error for both inputs ("Enter both numbers.").
  const rangeError = getIn(errors, `${base}.value`);
  const showRangeError =
    input === "number_range" &&
    typeof rangeError === "string" &&
    (submitCount > 0 || !!getIn(touched, `${base}.value`));

  const changeType = (type: string) => {
    void setFieldValue(base, newCondition(definitions?.find((item) => item?.type === type)));
  };

  const changeOperator = (operator: string) => {
    const nextInput = conditionInput(definition, operator);
    void setFieldValue(`${base}.operator`, operator);
    if (nextInput !== input) void setFieldValue(`${base}.value`, emptyValue(nextInput));
  };

  const unitProps =
    definition?.unit === "currency"
      ? { startAdornment: appConfig?.currency_symbol }
      : definition?.unit === "weight"
        ? { endAdornment: weightUnit }
        : {};

  return (
    <div className="flex flex-wrap items-start gap-2 rounded-md border border-solid border-card-border bg-card-header p-3">
      <FormSelect
        name={`${base}.type`}
        ariaLabel={__("Condition", "syncifyer-cod-manager")}
        width="sm"
        onValueChange={changeType}
        options={(definitions ?? []).map((item) => ({ value: item.type, label: item.label, group: item.group }))}
      />
      <FormSelect
        name={`${base}.operator`}
        ariaLabel={__("Operator", "syncifyer-cod-manager")}
        width="sm"
        onValueChange={changeOperator}
        options={(definition?.operators ?? []).map((op) => ({ value: op.value, label: op.label }))}
      />

      <div className="min-w-[220px] flex-1">
        {input === "number" && (
          <FormInput
            name={`${base}.value`}
            type="number"
            step="any"
            min={0}
            aria-label={__("Value", "syncifyer-cod-manager")}
            {...unitProps}
          />
        )}
        {input === "number_range" && (
          <div className="flex flex-wrap items-start gap-2">
            <FormInput
              name={`${base}.value.0`}
              type="number"
              step="any"
              min={0}
              aria-label={__("From", "syncifyer-cod-manager")}
              width="sm"
              hideError
              className="max-w-[160px]"
              {...unitProps}
            />
            <span className="pt-2.5 text-sm text-content-muted">{__("and", "syncifyer-cod-manager")}</span>
            <FormInput
              name={`${base}.value.1`}
              type="number"
              step="any"
              min={0}
              aria-label={__("To", "syncifyer-cod-manager")}
              width="sm"
              hideError
              className="max-w-[160px]"
              {...unitProps}
            />
            {showRangeError && <CommonError title={rangeError} classes="basis-full" />}
          </div>
        )}
        {input === "lookup" && (
          <FormMultiSelect
            key={`${condition?.type}-${definition?.lookup}`}
            name={`${base}.value`}
            ariaLabel={definition?.label ?? __("Values", "syncifyer-cod-manager")}
            lookup={definition?.lookup}
            searchable={!!definition?.searchable}
            width="full"
          />
        )}
        {input === "tags" && (
          <FormTagsInput
            name={`${base}.value`}
            ariaLabel={definition?.label ?? __("Values", "syncifyer-cod-manager")}
            placeholder={definition?.placeholder}
            helperText={definition?.help}
            width="full"
          />
        )}
      </div>

      <IconButton
        icon="delete"
        tone="danger"
        label={__("Remove condition", "syncifyer-cod-manager")}
        onClick={onRemove}
        disabled={!canRemove}
        className="mt-1"
      />
    </div>
  );
};

export default ConditionRow;
