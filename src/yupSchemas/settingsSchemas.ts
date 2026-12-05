import * as yup from "yup";
import type { AnySchema } from "yup";
import { __ } from "src/i18n";
import { amountField, wholeNumberField } from "src/yupSchemas/yupSchemas";

/**
 * Validate a field only while it is shown. Fields hidden by a toggle (e.g. fee.enabled = off)
 * are not validated, so a hidden value can never block saving.
 */
const whenOn = (toggle: string, schema: AnySchema) =>
  yup.mixed().when(toggle, {
    is: true,
    then: () => schema,
    otherwise: () => yup.mixed().notRequired(),
  });

export const getFeeSchema = () =>
  yup.object({
    fee: yup.object({
      amount: whenOn(
        "enabled",
        amountField().when("type", {
          is: "percent",
          then: (schema) =>
            schema.max(100, __("A percentage can't be more than 100.", "syncifyer-cod-manager")),
        }),
      ),
      min: whenOn("enabled", amountField()),
      max: whenOn(
        "enabled",
        amountField().test(
          "max-above-min",
          __("Maximum fee must be greater than the minimum fee.", "syncifyer-cod-manager"),
          (value, context) => {
            const min = (context?.parent?.min ?? null) as number | null;
            return !value || !min || value >= min;
          },
        ),
      ),
      free_over: whenOn("enabled", amountField()),
      // Rounding step is shown only when the fee is on AND rounding is not "none".
      rounding_step: yup.mixed().when(["enabled", "rounding"], {
        is: (enabled: boolean, rounding: string) => enabled && rounding !== "none",
        then: () =>
          amountField().moreThan(0, __("Must be more than 0.", "syncifyer-cod-manager")),
        otherwise: () => yup.mixed().notRequired(),
      }),
    }),
  });

export const getConfirmationSchema = () =>
  yup.object({
    confirmation: yup.object({
      link_hours: yup.mixed().when(["enabled", "send_email"], {
        is: (enabled: boolean, sendEmail: boolean) => enabled && sendEmail,
        then: () => wholeNumberField(1),
        otherwise: () => yup.mixed().notRequired(),
      }),
      reminder_hours: whenOn("enabled", wholeNumberField()),
      auto_cancel_hours: whenOn("enabled", wholeNumberField()),
      skip_returning_min: whenOn("enabled", wholeNumberField()),
    }),
  });
