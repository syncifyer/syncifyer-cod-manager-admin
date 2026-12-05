import { useParams } from "react-router-dom";
import { CustomAlert } from "src/components";
import SettingsFormLayout from "src/components/SettingsFormLayout";
import { useRuleForm } from "src/hooks/useRuleForm";
import { __ } from "src/i18n";
import RuleConditionsSection from "src/pages/rules/rule-form/RuleConditionsSection";
import RuleDetailsSection from "src/pages/rules/rule-form/RuleDetailsSection";
import RuleMessageSection from "src/pages/rules/rule-form/RuleMessageSection";

/** Add rule (#/rules/create) and Edit rule (#/rules/edit/:ruleId). */
const RuleEdit = () => {
  const { ruleId } = useParams();
  const { formik, conditions, weightUnit, notFound, loading, saving, loadFailed, reload } = useRuleForm(ruleId);

  return (
    <SettingsFormLayout
      title={ruleId ? __("Edit rule", "syncifyer-cod-manager") : __("Add rule", "syncifyer-cod-manager")}
      back={{ to: "/rules", label: __("Back to rules", "syncifyer-cod-manager") }}
      formik={formik}
      loading={loading}
      saving={saving}
      loadFailed={loadFailed}
      onRetry={reload}
    >
      {notFound ? (
        <CustomAlert type="warning" title={__("Rule not found", "syncifyer-cod-manager")}>
          {__("This rule was deleted or doesn't exist.", "syncifyer-cod-manager")}
        </CustomAlert>
      ) : (
        <>
          <RuleDetailsSection />
          <RuleConditionsSection definitions={conditions} weightUnit={weightUnit} />
          <RuleMessageSection />
        </>
      )}
    </SettingsFormLayout>
  );
};

export default RuleEdit;
