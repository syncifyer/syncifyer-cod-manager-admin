import * as yup from "yup";
import { __ } from "src/i18n";
import type { ConditionDefinition } from "src/types/rules";
import { conditionInput } from "src/utils/ruleUtils";

const isNumber = (value: unknown) => typeof value === "number" && Number.isFinite(value);

/** Validation for the Add / Edit rule form. The value rule depends on the condition type/operator. */
export const getRuleSchema = (definitions: ConditionDefinition[]) =>
  yup.object({
    rule: yup.object({
      name: yup
        .string()
        .trim()
        .required(__("Enter a rule name.", "syncifyer-cod-manager"))
        .max(100, __("Use at most 100 characters.", "syncifyer-cod-manager")),
      message: yup.string().max(500, __("Use at most 500 characters.", "syncifyer-cod-manager")),
      conditions: yup
        .array()
        .min(1, __("Add at least one condition.", "syncifyer-cod-manager"))
        .of(
          yup.object({
            value: yup.mixed().test("condition-value", "", (value, context) => {
              const parent = (context?.parent ?? {}) as { type?: string; operator?: string };
              const definition = definitions?.find((item) => item?.type === parent?.type);
              const input = conditionInput(definition, parent?.operator ?? "");
              const fail = (message: string) => context.createError({ message });

              switch (input) {
                case "number":
                  return isNumber(value) || fail(__("Enter a number.", "syncifyer-cod-manager"));
                case "number_range": {
                  const range = Array.isArray(value) ? value : [];
                  return (
                    (isNumber(range?.[0]) && isNumber(range?.[1])) ||
                    fail(__("Enter both numbers.", "syncifyer-cod-manager"))
                  );
                }
                case "lookup":
                case "tags":
                  return (
                    (Array.isArray(value) && value.length > 0) ||
                    fail(__("Add at least one value.", "syncifyer-cod-manager"))
                  );
                default:
                  return true;
              }
            }),
          }),
        ),
    }),
  });
