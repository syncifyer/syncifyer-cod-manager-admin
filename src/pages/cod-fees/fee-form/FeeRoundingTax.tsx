import { useFormikContext } from "formik";
import {
  DependentFields,
  FormGroupWrapper,
  FormInput,
  FormRadioGroup,
  FormSwitch,
} from "src/components";
import { appConfig } from "src/config/appConfig";
import { __ } from "src/i18n";
import type { FeeFormValues } from "src/pages/cod-fees/fee-form/feeFormTypes";

const FeeRoundingTax = () => {
  const { values } = useFormikContext<FeeFormValues>();

  // Hidden while the COD fee is turned off.
  if (!values?.fee?.enabled) return null;

  return (
    <FormGroupWrapper
      icon="receipt_long"
      title={__("Rounding & Tax", "syncifyer-cod-manager")}
      description={__("How the fee is rounded and taxed.", "syncifyer-cod-manager")}
    >
      <FormRadioGroup
        name="fee.rounding"
        label={__("How would you like to round the fee?", "syncifyer-cod-manager")}
        tooltip={__(
          "Useful for percentage fees, for example 2.37 → 2.50.",
          "syncifyer-cod-manager",
        )}
        options={[
          { value: "none", label: __("No rounding", "syncifyer-cod-manager") },
          { value: "up", label: __("Round up", "syncifyer-cod-manager") },
          { value: "nearest", label: __("Round to nearest", "syncifyer-cod-manager") },
        ]}
      />
      <DependentFields show={(values?.fee?.rounding ?? "none") !== "none"} under="radio">
        <FormInput
          name="fee.rounding_step"
          type="number"
          step="any"
          min={0.01}
          label={__("Round to multiples of", "syncifyer-cod-manager")}
          tooltip={__("For example 0.50 or 1.", "syncifyer-cod-manager")}
          startAdornment={appConfig?.currency_symbol}
        />
      </DependentFields>
      <FormSwitch
        name="fee.taxable"
        label={__("Fee is taxable", "syncifyer-cod-manager")}
        tooltip={__(
          "WooCommerce adds tax to the fee using the tax class you choose.",
          "syncifyer-cod-manager",
        )}
      />
      <DependentFields show={!!values?.fee?.taxable}>
        <FormInput
          name="fee.tax_class"
          label={__("Tax class", "syncifyer-cod-manager")}
          tooltip={__(
            "Tax class slug, for example reduced-rate. Leave empty for the standard rate.",
            "syncifyer-cod-manager",
          )}
          placeholder={__("Standard rate", "syncifyer-cod-manager")}
          width="sm"
        />
      </DependentFields>
    </FormGroupWrapper>
  );
};

export default FeeRoundingTax;
