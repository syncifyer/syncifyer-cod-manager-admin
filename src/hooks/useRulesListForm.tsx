import { useFormik } from "formik";
import { useState } from "react";
import { ApiEndpoints } from "src/config/apiEndpoints";
import { useApiRequest } from "src/hooks/useApiRequest";
import { useUnsavedChangesWarning } from "src/hooks/useUnsavedChangesWarning";
import { __ } from "src/i18n";
import type { RulesListFormValues } from "src/pages/rules/rule-form/ruleFormTypes";
import { showSnackbarMessage } from "src/services/snackBarService";
import type { RulesResponse } from "src/types/rules";
import type { Settings } from "src/types/settings";

/**
 * Rules list page: the "Enable COD rules" switch (settings) + the ordered rules list (/rules).
 * Save writes both.
 */
export const useRulesListForm = () => {
  const [enabled, setEnabled] = useState<boolean | null>(null);
  const [rulesData, setRulesData] = useState<RulesResponse | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);

  const { loading: settingsLoading, refetch: reloadSettings } = useApiRequest<Settings>({
    url: ApiEndpoints.settings,
    method: "GET",
    onSuccess: (settings) => setEnabled(settings?.rules?.enabled ?? true),
    onError: () => setLoadFailed(true),
  });
  const { loading: rulesLoading, refetch: reloadRules } = useApiRequest<RulesResponse>({
    url: ApiEndpoints.rules,
    method: "GET",
    onSuccess: (data) => setRulesData(data ?? null),
    onError: () => setLoadFailed(true),
  });
  const { refetch: saveSettings } = useApiRequest<Settings>({
    url: ApiEndpoints.settings,
    method: "POST",
    skip: true,
  });
  const { refetch: saveRules } = useApiRequest<RulesResponse>({
    url: ApiEndpoints.rules,
    method: "POST",
    skip: true,
  });
  const [saving, setSaving] = useState(false);

  const ready = enabled !== null && rulesData !== null;

  const formik = useFormik<RulesListFormValues>({
    initialValues: { enabled: enabled ?? true, rules: rulesData?.rules ?? [] },
    enableReinitialize: true,
    onSubmit: async (values) => {
      setSaving(true);
      const settings = await saveSettings({ data: { rules: { enabled: !!values?.enabled } } });
      const saved = settings ? await saveRules({ data: { rules: values?.rules ?? [] } }) : undefined;
      setSaving(false);
      if (settings && saved) {
        setEnabled(settings?.rules?.enabled ?? !!values?.enabled);
        setRulesData(saved);
        showSnackbarMessage(__("Rules saved.", "syncifyer-cod-manager"), "success");
      }
    },
  });

  useUnsavedChangesWarning(formik.dirty);

  return {
    formik,
    loading: !loadFailed && (settingsLoading || rulesLoading || !ready),
    saving,
    loadFailed,
    reload: () => {
      setLoadFailed(false);
      void reloadSettings();
      void reloadRules();
    },
  };
};
