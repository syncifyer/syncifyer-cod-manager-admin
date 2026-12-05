import SettingsFormLayout from "src/components/SettingsFormLayout";
import { useSettingsForm } from "src/hooks/useSettingsForm";
import { __ } from "src/i18n";
import FeeDetails from "src/pages/cod-fees/fee-form/FeeDetails";
import FeeLimits from "src/pages/cod-fees/fee-form/FeeLimits";
import FeeRoundingTax from "src/pages/cod-fees/fee-form/FeeRoundingTax";
import { getFeeSchema } from "src/yupSchemas/settingsSchemas";

const sections = ["fee"] as const;

const CodFees = () => {
  const { formik, loading, saving, loadFailed, reload } = useSettingsForm(sections, getFeeSchema());

  return (
    <SettingsFormLayout
      title={__("COD Fees", "syncifyer-cod-manager")}
      formik={formik}
      loading={loading}
      saving={saving}
      loadFailed={loadFailed}
      onRetry={reload}
    >
      <FeeDetails />
      <FeeLimits />
      <FeeRoundingTax />
    </SettingsFormLayout>
  );
};

export default CodFees;
