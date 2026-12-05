import type { ConditionDefinition, ConditionInput, Rule, RuleCondition } from "src/types/rules";

/** Input used for a condition + operator (operator can override the condition's input). */
export const conditionInput = (
  definition: ConditionDefinition | undefined,
  operator: string,
): ConditionInput => {
  const op = definition?.operators?.find((item) => item?.value === operator);
  return op?.input ?? definition?.input ?? "none";
};

/** Empty value for an input type. */
export const emptyValue = (input: ConditionInput): unknown => {
  switch (input) {
    case "number":
      return null;
    case "number_range":
      return [null, null];
    case "lookup":
    case "tags":
      return [];
    default:
      return null;
  }
};

/** A new condition of a given type (first operator, empty value). */
export const newCondition = (definition: ConditionDefinition | undefined): RuleCondition => {
  const operator = definition?.operators?.[0]?.value ?? "";
  return {
    type: definition?.type ?? "",
    operator,
    value: emptyValue(conditionInput(definition, operator)),
  };
};

/** A new rule with one condition (the first definition, usually "Cart subtotal"). */
export const newRule = (definitions: ConditionDefinition[]): Rule => ({
  id: "",
  enabled: true,
  name: "",
  mode: "disable",
  conditions: [newCondition(definitions?.[0])],
  message: "",
});

/** Random id for a duplicated rule (the server keeps it if valid). */
export const newRuleId = (): string => `r_${Math.random().toString(36).slice(2, 10)}`;
