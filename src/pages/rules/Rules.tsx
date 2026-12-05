import { useNavigate } from "react-router-dom";
import { PrimaryBtn } from "src/components";
import MaterialIcon from "src/components/MaterialIcon";
import SettingsFormLayout from "src/components/SettingsFormLayout";
import { useRulesListForm } from "src/hooks/useRulesListForm";
import { __ } from "src/i18n";
import RulesListSection from "src/pages/rules/rule-list/RulesListSection";
import RulesToggleSection from "src/pages/rules/rule-list/RulesToggleSection";

/** Rules list (#/rules): page switch + ordered rules. */
const Rules = () => {
  const navigate = useNavigate();
  const { formik, loading, saving, loadFailed, reload } = useRulesListForm();
  const dirty = formik.dirty;

  return (
    <SettingsFormLayout
      title={__("COD Rules", "syncifyer-cod-manager")}
      actions={
        !loading && !!formik.values?.enabled ? (
          <PrimaryBtn
            startIcon={<MaterialIcon name="add" size={18} />}
            disabled={dirty}
            title={dirty ? __("Save or discard your changes first.", "syncifyer-cod-manager") : undefined}
            onClick={() => navigate("/rules/create")}
          >
            {__("Add rule", "syncifyer-cod-manager")}
          </PrimaryBtn>
        ) : null
      }
      formik={formik}
      loading={loading}
      saving={saving}
      loadFailed={loadFailed}
      onRetry={reload}
    >
      <RulesToggleSection />
      <RulesListSection />
    </SettingsFormLayout>
  );
};

export default Rules;
