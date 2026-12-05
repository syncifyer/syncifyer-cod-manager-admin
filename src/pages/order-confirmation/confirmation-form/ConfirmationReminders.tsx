import { useFormikContext } from "formik";
import { FieldRow, FormGroupWrapper, FormInput } from "src/components";
import { __ } from "src/i18n";
import type { ConfirmationFormValues } from "src/pages/order-confirmation/confirmation-form/confirmationFormTypes";

const ConfirmationReminders = () => {
  const { values } = useFormikContext<ConfirmationFormValues>();
  const hours = __("hours", "syncifyer-cod-manager");

  // Hidden while order confirmation is turned off.
  if (!values?.confirmation?.enabled) return null;

  return (
    <FormGroupWrapper
      icon="schedule"
      title={__("Reminders & Auto-cancel", "syncifyer-cod-manager")}
      description={__(
        "Follow up on unconfirmed orders. Use 0 to turn an option off.",
        "syncifyer-cod-manager",
      )}
    >
      <FieldRow>
        <FormInput
          name="confirmation.reminder_hours"
          type="number"
          min={0}
          step={1}
          label={__("Send a reminder after", "syncifyer-cod-manager")}
          tooltip={__(
            "Emails the customer again if the order is still unconfirmed.",
            "syncifyer-cod-manager",
          )}
          endAdornment={hours}
        />
        <FormInput
          name="confirmation.auto_cancel_hours"
          type="number"
          min={0}
          step={1}
          label={__("Cancel unconfirmed orders after", "syncifyer-cod-manager")}
          tooltip={__(
            "Cancels the order and restocks the items.",
            "syncifyer-cod-manager",
          )}
          endAdornment={hours}
        />
        <FormInput
          name="confirmation.skip_returning_min"
          type="number"
          min={0}
          step={1}
          label={__("Skip returning customers with", "syncifyer-cod-manager")}
          tooltip={__(
            "Customers with at least this many completed orders are not asked to confirm.",
            "syncifyer-cod-manager",
          )}
          endAdornment={__("orders", "syncifyer-cod-manager")}
        />
      </FieldRow>
    </FormGroupWrapper>
  );
};

export default ConfirmationReminders;
