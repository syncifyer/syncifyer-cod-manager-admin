import SettingsFormLayout from "src/components/SettingsFormLayout";
import { useSettingsForm } from "src/hooks/useSettingsForm";
import { __ } from "src/i18n";
import AdvancedSettings from "src/pages/settings/settings-form/AdvancedSettings";

// Refused order tracking ("tracking" section) is planned for v1.1.
const sections = ["advanced"] as const;

const Settings = () => {
  const { formik, loading, saving, loadFailed, reload } = useSettingsForm(sections);

  return (
    <SettingsFormLayout
      title={__("Settings", "syncifyer-cod-manager")}
      formik={formik}
      loading={loading}
      saving={saving}
      loadFailed={loadFailed}
      onRetry={reload}
    >
      <AdvancedSettings />
    </SettingsFormLayout>
  );
};

export default Settings;
