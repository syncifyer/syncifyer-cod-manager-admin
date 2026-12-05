import { useFormikContext } from "formik";
import {
  DependentFields,
  FieldRow,
  FormGroupWrapper,
  FormInput,
  FormRadioGroup,
  FormSwitch,
} from "src/components";
import { appConfig } from "src/config/appConfig";
import { __ } from "src/i18n";
import type { FeeFormValues } from "src/pages/cod-fees/fee-form/feeFormTypes";

const FeeDetails = () => {
  const { values } = useFormikContext<FeeFormValues>();
  const isPercent = values?.fee?.type === "percent";

  return (
    <FormGroupWrapper
      icon="payments"
      title={__("COD Fee", "syncifyer-cod-manager")}
      description={__(
        "Extra charge added when the customer pays with cash on delivery.",
        "syncifyer-cod-manager",
      )}
    >
      <FormSwitch
        name="fee.enabled"
        label={__("Charge a COD fee", "syncifyer-cod-manager")}
        tooltip={__(
          "The fee is added to the order total only when cash on delivery is selected at checkout.",
          "syncifyer-cod-manager",
        )}
      />
      <DependentFields show={!!values?.fee?.enabled}>
        <FormRadioGroup
          name="fee.type"
          label={__("Fee type", "syncifyer-cod-manager")}
          tooltip={__("A fixed amount, or a percentage of the cart.", "syncifyer-cod-manager")}
          options={[
            { value: "fixed", label: __("Fixed amount", "syncifyer-cod-manager") },
            { value: "percent", label: __("Percentage", "syncifyer-cod-manager") },
          ]}
        />
        <DependentFields show={isPercent} under="radio">
          <FormRadioGroup
            name="fee.percent_base"
            label={__("Percentage of", "syncifyer-cod-manager")}
            tooltip={__(
              "Which cart amount the percentage is calculated from.",
              "syncifyer-cod-manager",
            )}
            options={[
              { value: "subtotal", label: __("Cart subtotal", "syncifyer-cod-manager") },
              {
                value: "subtotal_shipping",
                label: __("Subtotal + shipping", "syncifyer-cod-manager"),
              },
            ]}
          />
        </DependentFields>
        <FieldRow>
          <FormInput
            name="fee.amount"
            type="number"
            step="any"
            min={0}
            label={__("Fee amount", "syncifyer-cod-manager")}
            tooltip={
              isPercent
                ? __("Percentage of the cart, for example 2 for 2%.", "syncifyer-cod-manager")
                : __("Fixed amount added to the order.", "syncifyer-cod-manager")
            }
            startAdornment={isPercent ? undefined : appConfig?.currency_symbol}
            endAdornment={isPercent ? "%" : undefined}
          />
          <FormInput
            name="fee.label"
            label={__("Fee label", "syncifyer-cod-manager")}
            tooltip={__(
              "Shown in the cart, checkout and order emails. Leave empty to use the default.",
              "syncifyer-cod-manager",
            )}
            placeholder={__("Cash on delivery fee", "syncifyer-cod-manager")}
            maxLength={100}
          />
        </FieldRow>
      </DependentFields>
    </FormGroupWrapper>
  );
};

export default FeeDetails;
