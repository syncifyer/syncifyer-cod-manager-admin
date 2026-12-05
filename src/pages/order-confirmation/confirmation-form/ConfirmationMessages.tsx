import { useFormikContext } from "formik";
import { FormGroupWrapper, FormTextarea } from "src/components";
import { __ } from "src/i18n";
import type { ConfirmationFormValues } from "src/pages/order-confirmation/confirmation-form/confirmationFormTypes";

const ConfirmationMessages = () => {
  const { values } = useFormikContext<ConfirmationFormValues>();

  // Hidden while order confirmation is turned off.
  if (!values?.confirmation?.enabled) return null;

  return (
    <FormGroupWrapper
      icon="chat"
      title={__("Messages", "syncifyer-cod-manager")}
      description={__(
        "Text shown to customers. Leave empty to use the default.",
        "syncifyer-cod-manager",
      )}
      note={__(
        "Placeholders: {customer_name}, {order_number}, {order_total}.",
        "syncifyer-cod-manager",
      )}
    >
      <FormTextarea
        name="confirmation.thankyou_notice"
        rows={4}
        label={__("Thank-you page notice", "syncifyer-cod-manager")}
        tooltip={__(
          "Shown after checkout, asking the customer to confirm the order.",
          "syncifyer-cod-manager",
        )}
      />
    </FormGroupWrapper>
  );
};

export default ConfirmationMessages;
