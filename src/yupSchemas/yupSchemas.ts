import * as yup from "yup";
import { __ } from "src/i18n";

/** Reusable field rules. Functions, so messages are translated at use time. */
export const amountField = () =>
  yup
    .number()
    .typeError(__("Enter a number.", "syncifyer-cod-manager"))
    .required(__("This field is required.", "syncifyer-cod-manager"))
    .min(0, __("Must be 0 or more.", "syncifyer-cod-manager"));

export const wholeNumberField = (min = 0) =>
  amountField()
    .integer(__("Enter a whole number.", "syncifyer-cod-manager"))
    .min(
      min,
      min === 0
        ? __("Must be 0 or more.", "syncifyer-cod-manager")
        : __("Must be 1 or more.", "syncifyer-cod-manager"),
    );
