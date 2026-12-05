import SettingsFormLayout from "src/components/SettingsFormLayout";
import { useSettingsForm } from "src/hooks/useSettingsForm";
import { __ } from "src/i18n";
import ConfirmationGeneral from "src/pages/order-confirmation/confirmation-form/ConfirmationGeneral";
import ConfirmationMessages from "src/pages/order-confirmation/confirmation-form/ConfirmationMessages";
import ConfirmationReminders from "src/pages/order-confirmation/confirmation-form/ConfirmationReminders";
import { getConfirmationSchema } from "src/yupSchemas/settingsSchemas";

const sections = ["confirmation"] as const;

const OrderConfirmation = () => {
  const { formik, loading, saving, loadFailed, reload } = useSettingsForm(sections, getConfirmationSchema());

  return (
    <SettingsFormLayout
      title={__("Order Confirmation", "syncifyer-cod-manager")}
      formik={formik}
      loading={loading}
      saving={saving}
      loadFailed={loadFailed}
      onRetry={reload}
    >
      <ConfirmationGeneral />
      <ConfirmationReminders />
      <ConfirmationMessages />
    </SettingsFormLayout>
  );
};

export default OrderConfirmation;
