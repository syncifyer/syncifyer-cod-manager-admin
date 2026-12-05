import { useFormik } from "formik";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ApiEndpoints } from "src/config/apiEndpoints";
import { useApiRequest } from "src/hooks/useApiRequest";
import { useUnsavedChangesWarning } from "src/hooks/useUnsavedChangesWarning";
import { __ } from "src/i18n";
import type { RuleFormValues } from "src/pages/rules/rule-form/ruleFormTypes";
import { showSnackbarMessage } from "src/services/snackBarService";
import type { Rule, RulesResponse } from "src/types/rules";
import { newRule } from "src/utils/ruleUtils";
import { getRuleSchema } from "src/yupSchemas/ruleSchemas";

/**
 * Add / Edit rule page. Loads the whole list, edits one rule, saves the list back
 * (new rules are added at the end), then returns to the rules list.
 */
export const useRuleForm = (ruleId?: string) => {
  const navigate = useNavigate();
  const [data, setData] = useState<RulesResponse | null>(null);
  const [loadFailed, setLoadFailed] = useState(false);

  const { loading, refetch: reload } = useApiRequest<RulesResponse>({
    url: ApiEndpoints.rules,
    method: "GET",
    onSuccess: (response) => setData(response ?? null),
    onError: () => setLoadFailed(true),
  });
  const { loading: saving, refetch: saveRules } = useApiRequest<RulesResponse>({
    url: ApiEndpoints.rules,
    method: "POST",
    skip: true,
  });

  const conditions = useMemo(() => data?.conditions ?? [], [data]);
  const existing: Rule | undefined = ruleId ? data?.rules?.find((rule) => rule?.id === ruleId) : undefined;
  const notFound = !!ruleId && !!data && !existing;

  const formik = useFormik<RuleFormValues>({
    initialValues: { rule: existing ?? newRule(conditions) },
    enableReinitialize: true,
    validationSchema: getRuleSchema(conditions),
    onSubmit: async (values, helpers) => {
      const list = data?.rules ?? [];
      const rule = values?.rule;
      const next = ruleId ? list.map((item) => (item?.id === ruleId ? rule : item)) : [...list, rule];
      const saved = await saveRules({ data: { rules: next } });
      if (saved) {
        helpers.resetForm({ values });
        showSnackbarMessage(__("Rule saved.", "syncifyer-cod-manager"), "success");
        navigate("/rules");
      }
    },
  });

  useUnsavedChangesWarning(formik.dirty);

  return {
    formik,
    conditions,
    weightUnit: data?.weight_unit ?? "kg",
    notFound,
    loading: !loadFailed && (loading || !data),
    saving,
    loadFailed,
    reload: () => {
      setLoadFailed(false);
      void reload();
    },
  };
};
