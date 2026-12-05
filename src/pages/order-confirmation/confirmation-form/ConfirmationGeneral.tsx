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
import type { ConfirmationFormValues } from "src/pages/order-confirmation/confirmation-form/confirmationFormTypes";

const ConfirmationGeneral = () => {
  const { values } = useFormikContext<ConfirmationFormValues>();

  return (
    <FormGroupWrapper
      icon="task_alt"
      title={__("Order Confirmation", "syncifyer-cod-manager")}
      description={__(
        "Ask customers to confirm COD orders before you ship them.",
        "syncifyer-cod-manager",
      )}
      note={
        <>
          {__(
            "The confirmation email is a normal WooCommerce email: you can change its subject and text.",
            "syncifyer-cod-manager",
          )}{" "}
          <a
            href={`${appConfig?.admin_url ?? "/wp-admin/"}admin.php?page=wc-settings&tab=email&section=syncod_confirmation_email`}
            className="font-medium text-primary no-underline hover:underline"
          >
            {__("Edit the confirmation email", "syncifyer-cod-manager")}
          </a>
        </>
      }
    >
      <FormSwitch
        name="confirmation.enabled"
        label={__("Require confirmation for COD orders", "syncifyer-cod-manager")}
        tooltip={__(
          "New COD orders wait in the “Awaiting confirmation” status until the customer or you confirm them.",
          "syncifyer-cod-manager",
        )}
      />
      <DependentFields show={!!values?.confirmation?.enabled}>
        <FormRadioGroup
          name="confirmation.after_confirm"
          label={__("Order status after confirmation", "syncifyer-cod-manager")}
          tooltip={__(
            "The status the order moves to when it is confirmed.",
            "syncifyer-cod-manager",
          )}
          options={[
            { value: "processing", label: __("Processing", "syncifyer-cod-manager") },
            { value: "on-hold", label: __("On hold", "syncifyer-cod-manager") },
          ]}
        />
        <FormSwitch
          name="confirmation.send_email"
          label={__("Email a confirm/cancel link to the customer", "syncifyer-cod-manager")}
          tooltip={__(
            "The customer confirms or cancels with one click, no login needed.",
            "syncifyer-cod-manager",
          )}
        />
        <DependentFields show={!!values?.confirmation?.send_email}>
          <FormInput
            name="confirmation.link_hours"
            type="number"
            min={1}
            step={1}
            label={__("Confirmation link expires after", "syncifyer-cod-manager")}
            tooltip={__("After this time the link no longer works.", "syncifyer-cod-manager")}
            endAdornment={__("hours", "syncifyer-cod-manager")}
          />
        </DependentFields>
      </DependentFields>
    </FormGroupWrapper>
  );
};

export default ConfirmationGeneral;
