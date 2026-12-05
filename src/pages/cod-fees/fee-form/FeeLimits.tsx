import { useFormikContext } from "formik";
import { FieldRow, FormGroupWrapper, FormInput } from "src/components";
import { appConfig } from "src/config/appConfig";
import { __ } from "src/i18n";
import type { FeeFormValues } from "src/pages/cod-fees/fee-form/feeFormTypes";

const FeeLimits = () => {
  const { values } = useFormikContext<FeeFormValues>();
  const currency = appConfig?.currency_symbol;

  // Hidden while the COD fee is turned off.
  if (!values?.fee?.enabled) return null;

  return (
    <FormGroupWrapper
      icon="tune"
      title={__("Fee Limits", "syncifyer-cod-manager")}
      description={__(
        "Keep the fee within a range. Use 0 to turn a limit off.",
        "syncifyer-cod-manager",
      )}
    >
      <FieldRow>
        <FormInput
          name="fee.min"
          type="number"
          step="any"
          min={0}
          label={__("Minimum fee", "syncifyer-cod-manager")}
          tooltip={__("The fee is never lower than this amount.", "syncifyer-cod-manager")}
          startAdornment={currency}
        />
        <FormInput
          name="fee.max"
          type="number"
          step="any"
          min={0}
          label={__("Maximum fee", "syncifyer-cod-manager")}
          tooltip={__("The fee is never higher than this amount.", "syncifyer-cod-manager")}
          startAdornment={currency}
        />
        <FormInput
          name="fee.free_over"
          type="number"
          step="any"
          min={0}
          label={__("Free COD for orders over", "syncifyer-cod-manager")}
          tooltip={__(
            "No fee when the cart subtotal is at least this amount.",
            "syncifyer-cod-manager",
          )}
          startAdornment={currency}
        />
      </FieldRow>
    </FormGroupWrapper>
  );
};

export default FeeLimits;
