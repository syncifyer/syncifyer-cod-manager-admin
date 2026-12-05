import type { Rule } from "src/types/rules";

export interface RuleFormValues {
  rule: Rule;
}

export interface RulesListFormValues {
  /** Page switch "Enable COD rules" (settings: rules.enabled). */
  enabled: boolean;
  rules: Rule[];
}
