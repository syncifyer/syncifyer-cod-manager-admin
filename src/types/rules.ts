/** COD rules. Mirrors plugin/includes/Rules (RulesRepository, ConditionSchema). */

export type RuleMode = "disable" | "allow_only";

export type ConditionInput = "number" | "number_range" | "lookup" | "tags" | "none";

export interface RuleCondition {
  type: string;
  operator: string;
  value: unknown;
}

export interface Rule {
  id: string;
  enabled: boolean;
  name: string;
  mode: RuleMode;
  conditions: RuleCondition[];
  message: string;
}

export interface ConditionOperator {
  value: string;
  label: string;
  /** Overrides the condition's input for this operator (e.g. "between" → number_range). */
  input?: ConditionInput;
}

/** Sent by the server (translated); the condition builder renders from it. */
export interface ConditionDefinition {
  type: string;
  group: string;
  label: string;
  operators: ConditionOperator[];
  input: ConditionInput;
  lookup?: string;
  searchable?: boolean;
  unit?: "currency" | "weight";
  placeholder?: string;
  help?: string;
}

export interface RulesResponse {
  rules: Rule[];
  conditions: ConditionDefinition[];
  weight_unit: string;
}

export interface LookupOption {
  value: string;
  label: string;
}

export interface LookupResponse {
  items: LookupOption[];
}
